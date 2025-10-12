"use client";
import { DashboardLayout } from "@/components/shared/DashboardLayout";
import { DataTable } from "@/components/shared/data-table/DataTable";
import { useInspector } from "@/hooks/inspector/useInspector";
import { Loader2 } from "lucide-react";
import React, { useState } from "react";
import { InspectorColumns } from "./components/columns";
import AddInspector from "./components/AddInspector";

const page = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize] = useState(5);
  const { data, isLoading, isError, error, isFetching } = useInspector(
    pageNumber,
    pageSize
  );
  if (isLoading) {
    return (
      <DashboardLayout title="إدارة المفتشين">
        <div className="flex items-center justify-center py-20 text-gray-500">
          <Loader2 className="animate-spin mr-2" />
          جاري تحميل البيانات...
        </div>
      </DashboardLayout>
    );
  }

  if (isError) {
    return (
      <DashboardLayout title="إدارة المفتشين">
        <div className="text-center text-red-500 py-20">
          حدث خطأ أثناء تحميل البيانات: {(error as Error).message}
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="إدارة المفتشين">
      <div className="flex flex-row-reverse justify-between items-center mb-6">
        <AddInspector/>
      </div>

      <DataTable
        columns={InspectorColumns}
        data={data?.data ?? []}
        pagination={{
          currentPage: data?.metadata.currentPage ?? 1,
          totalPages: data?.metadata.totalPages ?? 1,
          totalCount: data?.metadata.totalCount ?? 0,
          pageSize,
          onPageChange: setPageNumber,
          isLoading: isFetching,
        }}
      />
    </DashboardLayout>
  );
};

export default page;

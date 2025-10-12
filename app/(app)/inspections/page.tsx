"use client"
import { DashboardLayout } from '@/components/shared/DashboardLayout';
import React, { useState } from 'react'
import { DataTable } from '@/components/shared/data-table/DataTable';
import { Loader2 } from 'lucide-react';
import { useInspection } from '@/hooks/inspection/useInspection';
import { InspectionColumns } from './components/Inspectionolumns';

const page = () => {
    const [pageNumber, setPageNumber] = useState(1);
    const [pageSize] = useState(5);
    const { data, isLoading, isError, error, isFetching } = useInspection(
      pageNumber,
      pageSize
    );
  
    if (isLoading) {
        return (
          <DashboardLayout title="إدارة الشركات">
            <div className="flex items-center justify-center py-20 text-gray-500">
              <Loader2 className="animate-spin mr-2" />
              جاري تحميل البيانات...
            </div>
          </DashboardLayout>
        );
      }
    
      if (isError) {
        return (
          <DashboardLayout title="إدارة الشركات">
            <div className="text-center text-red-500 py-20">
              حدث خطأ أثناء تحميل البيانات: {(error as Error).message}
            </div>
          </DashboardLayout>
        );
      }
    
      return (
        <DashboardLayout title="إدارة الشركات">
          <div className="flex flex-row-reverse justify-between items-center mb-6">
            {/* <AddCompany /> */}
          </div>
    
          <DataTable
            columns={InspectionColumns}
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
}

export default page
"use client"

import { useState } from "react"
import { DataTable } from "@/components/shared/data-table/DataTable"
import { userColumns } from "./components/columns"
import { Loader2 } from "lucide-react"
import { useUsers } from "@/hooks/user-management/useUsers"
import { DashboardLayout } from "@/components/shared/DashboardLayout"
import { SearchInput } from "@/components/shared/data-table/SearchInput"
import AddUser from "./components/AddUser"

export default function UserManagementPage() {
  const [pageNumber, setPageNumber] = useState(1)
  const [pageSize] = useState(5)
  const [search, setSearch] = useState("")

  const { data, isLoading, isError, error, isFetching } = useUsers(
    pageNumber,
    pageSize,
    search
  )

  const handleSearch = (value: string) => {
    setSearch(value)
    setPageNumber(1)
  }

  if (isLoading) {
    return (
      <DashboardLayout title="إدارة المستخدمين">
        <div className="flex items-center justify-center py-20 text-gray-500">
          <Loader2 className="animate-spin mr-2" />
          جاري تحميل البيانات...
        </div>
      </DashboardLayout>
    )
  }

  if (isError) {
    return (
      <DashboardLayout title="إدارة المستخدمين">
        <div className="text-center text-red-500 py-20">
          حدث خطأ أثناء تحميل البيانات: {(error as Error).message}
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout title="إدارة المستخدمين">
      <div className="flex flex-row-reverse justify-between items-center mb-6">
        <AddUser />
        <SearchInput
          placeholder="ابحث عن المستخدم..."
          onSearch={handleSearch}
          defaultValue={search}
          className="w-72"
        />
      </div>

      <DataTable
        columns={userColumns}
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
  )
}

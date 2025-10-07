import { ColumnDef } from "@tanstack/react-table"


export interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
    pagination?: {
      currentPage: number
      totalPages: number
      totalCount?: number
      pageSize?: number
      onPageChange: (page: number) => void
      isLoading?: boolean
    }
  }
  
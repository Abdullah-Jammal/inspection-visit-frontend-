import { useQuery, keepPreviousData } from "@tanstack/react-query"
import api from "@/lib/axios"

export interface User {
  id: string
  email: string
  fullName: string
  roles: string[]
}

export interface UserResponse {
  data: User[]
  metadata: {
    currentPage: number
    pageSize: number
    totalCount: number
    totalPages: number
    hasNext: boolean
    hasPrevious: boolean
  }
}

export const useUsers = (
  pageNumber: number,
  pageSize: number,
  search: string
) => {
  return useQuery<UserResponse>({
    queryKey: ["users", pageNumber, pageSize, search],
    queryFn: async () => {
      const response = await api.get<UserResponse>(
        `/UserManagement?PageNumber=${pageNumber}&PageSize=${pageSize}&Search=${search}`
      )
      return response.data
    },
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  })
}

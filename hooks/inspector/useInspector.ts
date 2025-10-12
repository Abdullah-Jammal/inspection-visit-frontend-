import api from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

interface Inspector {
    id: number
    firstName: string
    secondName: string
    thirdName: string
    currentVisitsCount: number
    previousVisitsCount: number
    isActive: boolean
    createdAt: string
  }
  
  interface InspectorResponse {
    data: Inspector[]
    metadata: {
      currentPage: number
      pageSize: number
      totalCount: number
      totalPages: number
      hasNext: boolean
      hasPrevious: boolean
    }
  }

  export const useInspector = (pageNumber: number, pageSize: number) => {
    return useQuery<InspectorResponse>({
      queryKey: ["inspectors", pageNumber, pageSize],
      queryFn: async () => {
        const res = await api.get<InspectorResponse>(
          `/Inspectors?PageNumber=${pageNumber}&PageSize=${pageSize}`
        )
        return res.data
      },
      placeholderData: (prev) => prev,
      staleTime: 1000 * 60 * 5,
      retry: 1,
    })
  }
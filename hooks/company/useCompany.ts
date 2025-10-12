import api from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

interface Company {
    id : number;
    name : string;
    address : string;
    city : string;
    registrationNumber : string
}

interface CompanyResponse {
    data: Company[]
    metadata: {
        currentPage: number
        pageSize: number
        totalCount: number
        totalPages: number
        hasNext: boolean
        hasPrevious: boolean
      }
}

export const useCompany = (pageNumber: number, pageSize: number) => {
    return useQuery<CompanyResponse>({
        queryKey: ["companies", pageNumber, pageSize],
        queryFn: async () => {
          const res = await api.get<CompanyResponse>(
            `/Company?PageNumber=${pageNumber}&PageSize=${pageSize}`
          )
          return res.data
        },
        placeholderData: (previousData) => previousData,
        staleTime: 1000 * 60 * 5,
        retry: 1,
      })
    }
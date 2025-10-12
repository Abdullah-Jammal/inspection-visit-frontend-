import api from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

interface Inspection {
  id: number;
  inspectionNumber: string;
  inspectorFullName: string;
  status: number;
  type: number;
  companyName: string;
  companyRegistrationNumber: string;
  date: string;
}

interface InspectionResponse {
  data: Inspection[];
  metadata: {
    currentPage: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

export const useInspection = (pageNumber: number, pageSize: number) => {
  return useQuery<InspectionResponse>({
    queryKey: ["inspections", pageNumber, pageSize],
    queryFn: async () => {
      const res = await api.get<InspectionResponse>(
        `/InspectionVisit?PageNumber=${pageNumber}&PageSize=${pageSize}`
      );
      return res.data;
    },
    placeholderData: (prev) => prev,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

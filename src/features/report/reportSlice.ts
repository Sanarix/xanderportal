import { apiSlice } from '@/app/api';
import { IProduct } from '@/types/item';

interface ReportParams {
  stat: string;
  period?: string;
}

interface ProductionTotal {
  total_count: number;
}

interface ProductionMonth {
  month_count: number;
}

interface PaymentsTotal {
  total_salary: number;
}

interface RevenueTotal {
  total_revenue: number;
}

const apiSliceWithReport = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getAllProduction: builder.query<ProductionTotal, ReportParams>({
      query: (params) => ({
        url: '/report',
        method: 'GET',
        params,
      }),
      providesTags: ['Product'],
    }),
    getMonthlyProduction: builder.query<ProductionMonth, ReportParams>({
      query: (params) => ({
        url: '/report',
        method: 'GET',
        params,
      }),
      providesTags: ['Product'],
    }),
    getAllPayments: builder.query<PaymentsTotal, ReportParams>({
      query: (params) => ({
        url: '/report',
        method: 'GET',
        params,
      }),
      providesTags: ['Debt'],
    }),
    getAllRevenue: builder.query<RevenueTotal, ReportParams>({
      query: (params) => ({
        url: '/report',
        method: 'GET',
        params,
      }),
      providesTags: ['Debt'],
    }),
    getAllProductionByModel: builder.query<IProduct[], ReportParams>({
      query: (params) => ({
        url: '/report',
        method: 'GET',
        params,
      }),
      providesTags: ['Product'],
    }),
  }),
});

export const {
  useGetAllProductionQuery,
  useGetMonthlyProductionQuery,
  useGetAllPaymentsQuery,
  useGetAllRevenueQuery,
  useGetAllProductionByModelQuery,
} = apiSliceWithReport;

import { apiSlice } from '@/app/api';

const apiSliceWithReport = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getAllProduction: builder.query({
      query: (params) => ({
        url: '/report',
        method: 'GET',
        params,
      }),
    }),
    getMonthlyProduction: builder.query({
      query: (params) => ({
        url: '/report',
        method: 'GET',
        params,
      }),
    }),
    getAllPayments: builder.query({
      query: (params) => ({
        url: '/report',
        method: 'GET',
        params,
      }),
    }),
    getAllRevenue: builder.query({
      query: (params) => ({
        url: '/report',
        method: 'GET',
        params,
      }),
    }),
    getAllProductionByModel: builder.query({
      query: (params) => ({
        url: '/report',
        method: 'GET',
        params,
      }),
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

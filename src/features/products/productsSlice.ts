import { apiSlice } from '@/api/apiSlice';

export const apiSliceWithPlanner = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getPlanner: builder.query({
      query: () => '/planner',
    }),
    getTodayPlanner: builder.query({
      query: () => '/planner/today',
    }),
    getYesterdayPlanner: builder.query({
      query: () => 'planner/yesterday',
    }),
    getLastWeekPlanner: builder.query({
      query: () => 'planner/lastWeek',
    }),
    getLastMonthPlanner: builder.query({
      query: () => 'planner/lastMonth',
    }),
    getTodayPlannerByUserId: builder.query({
      query: (userId) => ({
        url: `/planner/today/user/${userId}`,
        method: 'GET',
      }),
      providesTags: ['Product'],
    }),
    getProducts: builder.query({
      query: () => ({
        url: '/products',
        method: 'GET',
      }),
    }),
    addProduct: builder.mutation({
      query: (body) => ({
        url: '/planner/works',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Product'],
    }),
    changeProduct: builder.mutation({
      query: ({ body, itemId }) => ({
        url: `/planner/${itemId}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Product'],
    }),
    deleteProduct: builder.mutation({
      query: (itemId) => ({
        url: `/planner/${itemId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Product'],
    }),
  }),
});

export const {
  useGetPlannerQuery,
  useGetTodayPlannerQuery,
  useGetTodayPlannerByUserIdQuery,
  useLazyGetYesterdayPlannerQuery,
  useLazyGetLastWeekPlannerQuery,
  useLazyGetLastMonthPlannerQuery,
  useGetProductsQuery,
  useAddProductMutation,
  useChangeProductMutation,
  useDeleteProductMutation,
} = apiSliceWithPlanner;

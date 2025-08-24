import { apiSlice } from '@/app/api';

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

    addCompletedWork: builder.mutation({
      query: (body) => ({
        url: '/planner/works',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Product'],
    }),

    addProduct: builder.mutation({
      query: (body) => ({
        url: 'product/add',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Product'],
    }),

    editProduct: builder.mutation({
      query: ({ body, itemId }) => ({
        url: `/product/edit/${itemId}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Product'],
    }),

    deleteProduct: builder.mutation({
      query: (itemId) => ({
        url: `/product/delete/${itemId}`,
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
  useAddCompletedWorkMutation,
  useAddProductMutation,
  useEditProductMutation,
  useDeleteProductMutation,
} = apiSliceWithPlanner;

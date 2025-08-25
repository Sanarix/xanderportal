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
      query: () => '/planner/yesterday',
    }),

    getLastWeekPlanner: builder.query({
      query: () => '/planner/lastWeek',
    }),

    getLastMonthPlanner: builder.query({
      query: () => '/planner/lastMonth',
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
      providesTags: ['Product'],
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
      query: (product) => ({
        url: 'products/add',
        method: 'POST',
        body: product,
      }),
      invalidatesTags: ['Product'],
    }),

    editProduct: builder.mutation({
      query: (product) => ({
        url: `/products/edit`,
        method: 'PUT',
        body: product,
      }),
      invalidatesTags: ['Product'],
    }),

    deleteProduct: builder.mutation({
      query: (productId) => ({
        url: `/products/delete/${productId}`,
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

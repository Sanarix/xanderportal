import { apiSlice } from '../../api/apiSlice';

export const apiSliceWithPlanner = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getPlanner: builder.query({
      query: () => '/planner',
    }),
    getTodayPlanner: builder.query({
      query: () => '/planner/today',
    }),
    getTodayPlannerByUserId: builder.query({
      query: (userId) => ({
        url: `/planner/today/user/${userId}`,
        method: 'GET',
      }),
      providesTags: ['Product'],
    }),
    addProduct: builder.mutation({
      query: (body) => ({
        url: '/addWork',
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
  useAddProductMutation,
  useChangeProductMutation,
  useDeleteProductMutation,
} = apiSliceWithPlanner;

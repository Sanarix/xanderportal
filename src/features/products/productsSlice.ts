import { apiSlice } from '../../api/apiSlice';

export const apiSliceWithPlanner = apiSlice.injectEndpoints({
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
    }),
    addProduct: builder.mutation({
      query: (body) => ({
        url: '/addWork',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const { useGetPlannerQuery, useGetTodayPlannerQuery, useGetTodayPlannerByUserIdQuery, useAddProductMutation } =
  apiSliceWithPlanner;

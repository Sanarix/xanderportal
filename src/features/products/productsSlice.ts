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
  }),
});

export const { useGetPlannerQuery, useGetTodayPlannerQuery, useGetTodayPlannerByUserIdQuery } = apiSliceWithPlanner;

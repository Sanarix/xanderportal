import { apiSlice } from '@/app/api';

export const apiSliceWithPlanner = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    addCompletedWork: builder.mutation({
      query: (body) => ({
        url: '/planner/works',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Product'],
    }),
    editCompletedWork: builder.mutation({
      query: ({ body, workId }) => ({
        url: `/planner/edit/${workId}`,
        method: 'PATCH',
        body,
      }),
    }),
    deleteCompletedWork: builder.mutation({
      query: (workId) => ({
        url: `/planner/delete/${workId}`,
        method: 'DELETE',
      }),
    }),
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
  }),
});

export const {
  useAddCompletedWorkMutation,
  useEditCompletedWorkMutation,
  useDeleteCompletedWorkMutation,
  useGetPlannerQuery,
  useGetTodayPlannerQuery,
  useGetTodayPlannerByUserIdQuery,
  useLazyGetYesterdayPlannerQuery,
  useLazyGetLastWeekPlannerQuery,
  useLazyGetLastMonthPlannerQuery,
} = apiSliceWithPlanner;

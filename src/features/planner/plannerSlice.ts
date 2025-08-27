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
      query: ({ body, itemId }) => ({
        url: `/planner/edit/${itemId}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Product'],
    }),
    deleteCompletedWork: builder.mutation({
      query: (workId) => ({
        url: `/planner/delete/${workId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Product'],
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
  useGetPlannerQuery,
  useGetTodayPlannerQuery,
  useGetTodayPlannerByUserIdQuery,
  useLazyGetYesterdayPlannerQuery,
  useLazyGetLastWeekPlannerQuery,
  useLazyGetLastMonthPlannerQuery,
  useAddCompletedWorkMutation,
  useEditCompletedWorkMutation,
  useDeleteCompletedWorkMutation,
} = apiSliceWithPlanner;

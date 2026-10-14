import { apiSlice } from '@/app/api';
import { IProduct } from '@/types';

interface CompletedWorkBody {
  product_name: string;
  count: number | undefined;
}

interface EditCompletedWorkArg {
  body: CompletedWorkBody;
  itemId: number | undefined;
}

interface NewCompletedWork {
  product_id: number | undefined;
  user_id: number | null;
  product_name: string | undefined;
  product_price: number | undefined;
  count: number;
}

export const apiSliceWithPlanner = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    addCompletedWork: builder.mutation<unknown, NewCompletedWork>({
      query: (body) => ({
        url: '/planner/works',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Product'],
    }),
    editCompletedWork: builder.mutation<unknown, EditCompletedWorkArg>({
      query: ({ body, itemId }) => ({
        url: `/planner/edit/${itemId}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Product'],
    }),
    deleteCompletedWork: builder.mutation<unknown, number | undefined>({
      query: (workId) => ({
        url: `/planner/delete/${workId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Product'],
    }),
    getPlanner: builder.query<IProduct[], void>({
      query: () => '/planner',
      providesTags: ['Product'],
    }),

    getTodayPlanner: builder.query<IProduct[], null>({
      query: () => '/planner/today',
      providesTags: ['Product'],
    }),

    getYesterdayPlanner: builder.query<IProduct[], null>({
      query: () => '/planner/yesterday',
      providesTags: ['Product'],
    }),

    getLastWeekPlanner: builder.query<IProduct[], null>({
      query: () => '/planner/lastWeek',
      providesTags: ['Product'],
    }),

    getLastMonthPlanner: builder.query<IProduct[], null>({
      query: () => '/planner/lastMonth',
      providesTags: ['Product'],
    }),

    getTodayPlannerByUserId: builder.query<IProduct[], number | null>({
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

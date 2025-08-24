import { apiSlice } from '@/app/api';

export const apiSliceWithWorkersList = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getWorkersList: builder.query({
      query: () => ({
        url: '/users/workers',
        method: 'GET',
      }),
      providesTags: ['Workers'],
    }),
  }),
});

export const { useGetWorkersListQuery } = apiSliceWithWorkersList;

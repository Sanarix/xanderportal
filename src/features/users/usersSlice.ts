import { apiSlice } from '@/api/apiSlice';

export const apiSliceWithWorkersList = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getWorkersList: builder.query({
      query: () => ({
        url: '/users/workers',
        method: 'GET',
      }),
    }),
  }),
});

export const { useGetWorkersListQuery } = apiSliceWithWorkersList;

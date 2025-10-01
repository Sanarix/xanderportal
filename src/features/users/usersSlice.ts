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
    addWorker: builder.mutation({
      query: (newWorker) => ({
        url: '/users/addWorker',
        method: 'POST',
        body: newWorker,
      }),
      invalidatesTags: ['Workers'],
    }),
    editWorker: builder.mutation({
      query: (worker) => ({
        url: '/users/editWorker',
        method: 'PUT',
        body: worker,
      }),
      invalidatesTags: ['Workers'],
    }),
    deleteWorker: builder.mutation({
      query: (workerId) => ({
        url: `/users/deleteUser/${workerId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Workers'],
    }),
    changePassword: builder.mutation({
      query: (body) => ({
        url: '/users/changePassword',
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['Workers'],
    }),
  }),
});

export const {
  useGetWorkersListQuery,
  useAddWorkerMutation,
  useEditWorkerMutation,
  useDeleteWorkerMutation,
  useChangePasswordMutation,
} = apiSliceWithWorkersList;

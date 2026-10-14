import { apiSlice } from '@/app/api';
import { IWorker } from '@/types';

interface NewWorker {
  userName: string;
  password: string;
}

interface EditedWorker {
  userId: number;
  userName: string | undefined;
  password: string | undefined;
}

interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
  userId: number | null;
}

export const apiSliceWithWorkersList = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getWorkersList: builder.query<IWorker[], null>({
      query: () => ({
        url: '/users/workers',
        method: 'GET',
      }),
      providesTags: ['Workers'],
    }),
    addWorker: builder.mutation<unknown, NewWorker>({
      query: (newWorker) => ({
        url: '/users/addWorker',
        method: 'POST',
        body: newWorker,
      }),
      invalidatesTags: ['Workers'],
    }),
    editWorker: builder.mutation<unknown, EditedWorker>({
      query: (worker) => ({
        url: '/users/editWorker',
        method: 'PUT',
        body: worker,
      }),
      invalidatesTags: ['Workers'],
    }),
    deleteWorker: builder.mutation<unknown, number>({
      query: (workerId) => ({
        url: `/users/deleteUser/${workerId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Workers'],
    }),
    changePassword: builder.mutation<unknown, ChangePasswordRequest>({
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

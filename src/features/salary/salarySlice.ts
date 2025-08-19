import { apiSlice } from '@/api/apiSlice';

export const apiSliceWithSalary = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    calculateSalary: builder.mutation({
      query: () => ({
        url: '/calculateSalary',
        method: 'PUT',
      }),
      invalidatesTags: ['Debt'],
    }),
    getDebt: builder.query({
      query: () => ({
        url: '/users/debt',
        method: 'GET',
      }),
      providesTags: ['Debt'],
    }),
  }),
});

export const { useCalculateSalaryMutation } = apiSliceWithSalary;
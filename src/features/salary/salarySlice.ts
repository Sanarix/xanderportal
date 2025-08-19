import { apiSlice } from '@/api/apiSlice';

export const apiSliceWithSalary = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    calculateSalary: builder.mutation({
      query: () => ({
        url: '/calculateSalary',
        method: 'PUT',
      }),
      invalidatesTags: ['Debt', 'Workers'],
    }),
    getDebt: builder.query({
      query: () => ({
        url: '/users/debt',
        method: 'GET',
      }),
      providesTags: ['Debt'],
    }),
    updateDebts: builder.mutation({
      query: (transactions) => ({
        url: '/updateDebts',
        method: 'POST',
        body: { transactions },
      }),
      invalidatesTags: ['Debt', 'Workers'],
    }),
  }),
});

export const { useCalculateSalaryMutation, useGetDebtQuery, useUpdateDebtsMutation } = apiSliceWithSalary;

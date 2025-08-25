import { apiSlice } from '@/app/api';

export const apiSliceWithSalary = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    calculateSalary: builder.mutation({
      query: () => ({
        url: '/salary/calculateSalary',
        method: 'PUT',
      }),
      invalidatesTags: ['Debt', 'Workers'],
    }),
    getDebt: builder.query({
      query: () => ({
        url: '/salary/debt',
        method: 'GET',
      }),
      providesTags: ['Debt'],
    }),
    updateDebts: builder.mutation({
      query: (transactions) => ({
        url: '/salary/updateDebts',
        method: 'POST',
        body: { transactions },
      }),
      invalidatesTags: ['Debt', 'Workers'],
    }),
  }),
});

export const { useCalculateSalaryMutation, useGetDebtQuery, useUpdateDebtsMutation } = apiSliceWithSalary;

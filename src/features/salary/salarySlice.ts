import { apiSlice } from '@/api/apiSlice';

export const apiSliceWithSalary = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    calculateSalary: builder.mutation({
      query: () => ({
        url: '/calculateSalary',
        method: 'POST',
      }),
      invalidatesTags: ['Debt'],
    }),
  }),
});

export const { useCalculateSalaryMutation } = apiSliceWithSalary;

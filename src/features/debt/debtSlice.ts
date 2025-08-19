import { apiSlice } from '@/api/apiSlice';

export const debtSlice = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getDebt: builder.query({
      query: () => ({
        url: '/users/debt',
        method: 'GET',
      }),
      providesTags: ['Debt'],
    }),
  }),
});

export const { useGetDebtQuery } = debtSlice;

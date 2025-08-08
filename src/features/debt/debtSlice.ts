import { apiSlice } from '@/api/apiSlice';

export const debtSlice = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getDebt: builder.query({
      query: () => ({
        url: '/users/getDebt',
        method: 'GET',
      }),
      providesTags: ['Debt'],
    }),
  }),
});

export const { useGetDebtQuery } = debtSlice;

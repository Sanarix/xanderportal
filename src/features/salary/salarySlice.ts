import { createSlice } from '@reduxjs/toolkit';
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

const initialState = {
  lastUpdate: null,
};

export const salarySlice = createSlice({
  name: 'salary',
  initialState,
  reducers: {
    lastUpdateChanged: (state, action) => {
      const lastUpdate = action.payload;
      state.lastUpdate = lastUpdate;
    },
  },
});

export default salarySlice.reducer;
export const { lastUpdateChanged } = salarySlice.actions;

export const { useCalculateSalaryMutation, useGetDebtQuery, useUpdateDebtsMutation } = apiSliceWithSalary;

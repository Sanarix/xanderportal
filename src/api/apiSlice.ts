import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { SERVER_URL } from '../constants';

export const apiSlice = createApi({
  reducerPath: `api`,
  baseQuery: fetchBaseQuery({
    baseUrl: `${SERVER_URL}`,
  }),
  tagTypes: ['Auth', 'Product', 'Debt', 'Workers'],
  endpoints: () => ({}),
});

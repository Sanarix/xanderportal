import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: `api`,
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.APP_SERVER_URL,
    credentials: 'include',
  }),
  tagTypes: ['Auth', 'Product', 'Debt', 'Workers'],
  endpoints: () => ({}),
});

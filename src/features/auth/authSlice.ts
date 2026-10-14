import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { apiSlice } from '../../app/api';
import type { IUser } from '../../types';

export interface LoginRequest {
  userName: string;
  password: string;
}

export interface LoginResponse {
  isAuth: boolean;
  errorMessage?: string;
  user?: {
    id: number;
    userName: string;
    isAdmin?: boolean;
  };
}

export interface CheckIsAdminResponse {
  isAdmin: boolean;
}

export const apiSliceWithAuth = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: '/auth',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Auth'],
    }),
    checkIsAdmin: builder.query<CheckIsAdminResponse, LoginRequest>({
      query: (body) => ({
        url: '/checkIsAdmin',
        method: 'POST',
        body,
      }),
      providesTags: ['Auth'],
    }),
  }),
});

const initialState: IUser = {
  userId: null,
  userName: '',
  isAdmin: false,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    userLogged: (state, action: PayloadAction<{ userId: number; userName: string }>) => {
      state.userId = action.payload.userId;
      state.userName = action.payload.userName;
    },
    userLoggedOut: () => initialState,
    userIsAdmin: (state, action: PayloadAction<boolean>) => {
      state.isAdmin = action.payload;
    },
  },
});

export default authSlice.reducer;

export const { userLogged, userLoggedOut, userIsAdmin } = authSlice.actions;

export const { useLazyCheckIsAdminQuery, useLoginMutation } = apiSliceWithAuth;

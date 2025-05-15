import { createSlice } from '@reduxjs/toolkit';
import { apiSlice } from '../../api/apiSlice';
import type { IUser } from '../../types';

export const apiSliceWithAuth = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (body) => ({
        url: '/auth',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Auth'],
    }),
    //TODO типизировать builder.query<Возвращаемое значение, аргумент>
    checkIsAdmin: builder.query({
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
  password: '',
  isAdmin: false,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    userLogged: (state, action) => {
      const { userId, userName, password } = action.payload;
      state.userId = userId;
      state.userName = userName;
      state.password = password;
    },
    userLoggedOut: (state) => {
      state.userName = '';
    },
    userIsAdmin: (state, action) => {
      state.isAdmin = action.payload;
    },
  },
});

export default authSlice.reducer;

export const { userLogged, userLoggedOut, userIsAdmin } = authSlice.actions;

export const { useCheckIsAdminQuery, useLoginMutation } = apiSliceWithAuth;

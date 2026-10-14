import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  createTransform,
  PersistConfig,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { apiSlice } from '@/app/api';
import authReducer from '@/features/auth/authSlice';
import salaryReducer from '@/features/salary/salarySlice';
import type { IUser } from '@/types';

type StoredAuth = IUser & { password?: string };

function stripStoredPassword(state: StoredAuth): IUser {
  const copy = { ...state };
  delete copy.password;
  return copy;
}

const stripAuthPassword = createTransform<IUser, StoredAuth>(
  (state) => state,
  (state) => stripStoredPassword(state),
  { whitelist: ['auth'] }
);

const rootReducer = combineReducers({
  auth: authReducer,
  salary: salaryReducer,
  [apiSlice.reducerPath]: apiSlice.reducer,
});

type RootReducerState = ReturnType<typeof rootReducer>;

const persistConfig: PersistConfig<RootReducerState> = {
  key: 'root',
  storage,
  whitelist: ['auth', 'salary'],
  transforms: [stripAuthPassword],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(apiSlice.middleware),
});

export const persistor = persistStore(store);
export type AppStore = typeof store;
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

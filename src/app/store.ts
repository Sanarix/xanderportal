import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { apiSlice } from '@/app/api';
import authReducer from '@/features/auth/authSlice';
import salaryReducer from '@/features/salary/salarySlice';

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'salary'],
};

const rootReducer = combineReducers({
  auth: authReducer,
  salary: salaryReducer,
  [apiSlice.reducerPath]: apiSlice.reducer,
});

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

// import { combineReducers, configureStore } from '@reduxjs/toolkit';
// import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
// import storage from 'redux-persist/lib/storage';
// import { apiSlice } from '../api/apiSlice';
// import authReducer from '../features/auth/authSlice';
// import { createTransform } from 'redux-persist';

// const transform = createTransform(
//   // Преобразование состояния перед сохранением
//   (inboundState, key) => {
//     // Удалите данные, которые вы не хотите сохранять
//     const { unwantedField, ...rest } = inboundState; // Замените unwantedField на имя поля, которое нужно исключить
//     return rest;
//   },
//   // Преобразование состояния при восстановлении
//   (outboundState, key) => outboundState,
// );

// const persistConfig = {
//   key: 'root',
//   storage,
//   transforms: [transform], // Добавьте трансформацию
// };

// const rootReducer = combineReducers({
//   auth: authReducer,
//   [apiSlice.reducerPath]: apiSlice.reducer,
// });

// const persistedReducer = persistReducer(persistConfig, rootReducer);

// export const store = configureStore({
//   reducer: persistedReducer,
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware({
//       serializableCheck: {
//         ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
//       },
//     }).concat(apiSlice.middleware),
// });

// export const persistor = persistStore(store);
// export type AppStore = typeof store;
// export type AppDispatch = typeof store.dispatch;
// export type RootState = ReturnType<typeof store.getState>;

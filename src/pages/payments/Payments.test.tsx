import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { Payments } from './Payments';
import { apiSlice } from '@/app/api';
import { useGetWorkersListQuery } from '@/features/users/usersSlice';

const store = configureStore({
  reducer: {
    salary: (state = { lastUpdate: null }) => state,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware),
});

jest.mock('@/features/users/usersSlice', () => ({
  ...jest.requireActual('@/features/users/usersSlice'),
  useGetWorkersListQuery: jest.fn(),
}));
const mockUseGetWorkersListQuery = useGetWorkersListQuery as jest.Mock;

jest.mock('@/features/salary/salarySlice', () => ({
  ...jest.requireActual('@/features/salary/salarySlice'),
  useCalculateSalaryMutation: jest.fn(() => [jest.fn(), false]),
  useUpdateDebtsMutation: jest.fn(() => [jest.fn(), false]),
  lastUpdateChanged: jest.fn(() => '00.00.0000 : 00:00'),
}));

describe('-> Тест Payments', () => {
  test('', async () => {
    mockUseGetWorkersListQuery.mockReturnValue({
      data: [],
      isLoading: false,
    });

    render(
      <Provider store={store}>
        <Payments />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText('Подсчитать')).toBeInTheDocument();
    });
  });
});

import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { AdminHomePage } from './AdminHomePage';
import { apiSlice } from '@/app/api';
import {
  useGetTodayPlannerQuery,
  useLazyGetLastMonthPlannerQuery,
  useLazyGetLastWeekPlannerQuery,
  useLazyGetYesterdayPlannerQuery,
} from '@/features/planner/plannerSlice';

const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware),
});

jest.mock('@/features/planner/plannerSlice', () => {
  const originalModule = jest.requireActual('@/features/planner/plannerSlice');
  return {
    ...originalModule,
    useGetTodayPlannerQuery: jest.fn(),
    useLazyGetYesterdayPlannerQuery: jest.fn(),
    useLazyGetLastWeekPlannerQuery: jest.fn(),
    useLazyGetLastMonthPlannerQuery: jest.fn(),
  };
});

const mockUseGetTodayPlannerQuery = useGetTodayPlannerQuery as jest.Mock;
const mockUseLazyGetYesterdayPlannerQuery = useLazyGetYesterdayPlannerQuery as jest.Mock;
const mockUseLazyGetLastWeekPlannerQuery = useLazyGetLastWeekPlannerQuery as jest.Mock;
const mockUseLazyGetLastMonthPlannerQuery = useLazyGetLastMonthPlannerQuery as jest.Mock;

describe('-> Тест AdminHomePage', () => {
  beforeEach(() => {
    mockUseGetTodayPlannerQuery.mockReturnValue({
      data: [],
      isLoading: false,
    });
    mockUseLazyGetYesterdayPlannerQuery.mockReturnValue([
      jest.fn(),
      {
        data: [],
        isLoading: false,
      },
    ]);
    mockUseLazyGetLastWeekPlannerQuery.mockReturnValue([
      jest.fn(),
      {
        data: [],
        isLoading: false,
      },
    ]);
    mockUseLazyGetLastMonthPlannerQuery.mockReturnValue([
      jest.fn(),
      {
        data: [],
        isLoading: false,
      },
    ]);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('Если данных нет отобразится текст заглушка', async () => {
    render(
      <Provider store={store}>
        <AdminHomePage />
      </Provider>
    );
    await waitFor(() => {
      expect(screen.getByText('Сегодня нет выполненых работ')).toBeInTheDocument();
    });
  });

  test('Если есть данные, то они отобразятся на начальной вкладке', async () => {
    mockUseGetTodayPlannerQuery.mockReturnValue({
      data: [
        { id: 1, product_name: 'Серебро', count: 15 },
        { id: 2, product_name: 'Золото', count: 10 },
      ],
      isLoading: false,
    });

    render(
      <Provider store={store}>
        <AdminHomePage />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText('Серебро')).toBeInTheDocument();
      expect(screen.getByText(/15/)).toBeInTheDocument();
    });
  });

  test('При переходе на вкладку "Вчера" без данных - отобразится заглушка', async () => {
    render(
      <Provider store={store}>
        <AdminHomePage />
      </Provider>
    );
    fireEvent.click(screen.getByText('Вчера'));
    await waitFor(() => {
      expect(screen.getByText('За вчерашний день нет выполненых работ')).toBeInTheDocument();
    });
  });

  test('При переходе на вкладку "Вчера" данные выводятся', async () => {
    mockUseLazyGetYesterdayPlannerQuery.mockReturnValue([
      jest.fn(),
      {
        data: [{ id: 1, product_name: 'Чёрный блек', count: 150 }],
        isLoading: false,
      },
    ]);

    render(
      <Provider store={store}>
        <AdminHomePage />
      </Provider>
    );
    fireEvent.click(screen.getByText('Вчера'));
    await waitFor(() => {
      expect(screen.getByText('Чёрный блек')).toBeInTheDocument();
      expect(screen.getByText(/150/)).toBeInTheDocument();
    });
  });

  test('При переходе на вкладку "Неделя" без данных - отобразится заглушка', async () => {
    render(
      <Provider store={store}>
        <AdminHomePage />
      </Provider>
    );
    fireEvent.click(screen.getByText('Неделя'));
    await waitFor(() => {
      expect(screen.getByText('За последнюю неделю нет выполненых работ')).toBeInTheDocument();
    });
  });

  test('При переходе на вкладку "Неделя" данные выводятся', async () => {
    mockUseLazyGetLastWeekPlannerQuery.mockReturnValue([
      jest.fn(),
      {
        data: [{ id: 1, product_name: 'Без низа', count: 20 }],
        isLoading: false,
      },
    ]);

    render(
      <Provider store={store}>
        <AdminHomePage />
      </Provider>
    );
    fireEvent.click(screen.getByText('Неделя'));
    await waitFor(() => {
      expect(screen.getByText(/20/)).toBeInTheDocument();
      expect(screen.getByText('Без низа')).toBeInTheDocument();
    });
  });

  test('При переходе на вкладку "Месяц" без данных - отобразится заглушка', async () => {
    render(
      <Provider store={store}>
        <AdminHomePage />
      </Provider>
    );
    fireEvent.click(screen.getByText('Месяц'));
    await waitFor(() => {
      expect(screen.getByText('За последний месяц нет выполненых работ')).toBeInTheDocument();
    });
  });
  test('При переходе на вкладку "Месяц" данные выводятся', async () => {
    mockUseLazyGetLastMonthPlannerQuery.mockReturnValue([
      jest.fn(),
      {
        data: [{ id: 1, product_name: 'Золото', count: 40 }],
        isLoading: false,
      },
    ]);

    render(
      <Provider store={store}>
        <AdminHomePage />
      </Provider>
    );
    fireEvent.click(screen.getByText('Месяц'));
    await waitFor(() => {
      expect(screen.getByText(/40/)).toBeInTheDocument();
      expect(screen.getByText('Золото')).toBeInTheDocument();
    });
  });
});

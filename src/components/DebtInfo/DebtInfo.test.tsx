import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { DebtInfo } from './DebtInfo';
import { store } from '@/app/store';

jest.mock('@/features/salary/salarySlice', () => ({
  useGetDebtQuery: jest.fn(),
}));

import { useGetDebtQuery } from '@/features/salary/salarySlice';

describe('-> Тест компонента DebtInfo', () => {
  beforeEach(() => {
    fetchMock.resetMocks();
  });

  test('Проверка на отображение компонента', () => {
    render(
      <Provider store={store}>
        <DebtInfo />
      </Provider>
    );
    expect(screen.getByText('Долг:')).toBeInTheDocument();
  });

  test('Отображает сумму когда есть данные', () => {
    (useGetDebtQuery as jest.Mock).mockReturnValue({
      data: { salary: 5000 },
    });

    render(
      <Provider store={store}>
        <DebtInfo />
      </Provider>
    );

    expect(screen.queryByText(/5000/)).toBeInTheDocument();
  });

  test('Отображает 0 когда данных нет', () => {
    (useGetDebtQuery as jest.Mock).mockReturnValue({
      data: null,
    });

    render(
      <Provider store={store}>
        <DebtInfo />
      </Provider>
    );

    expect(screen.getByText('Долг:')).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument();
  });
});

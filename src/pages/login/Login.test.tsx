import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import { LogIn } from './LogIn';
import { apiSlice } from '@/app/api';

const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware),
});

const mockNavigateFn = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigateFn,
}));

jest.mock('@/features/auth/authSlice', () => ({
  ...jest.requireActual('@/features/auth/authSlice'),
  useLoginMutation: () => [
    jest.fn().mockImplementation(() => ({
      unwrap: () =>
        Promise.resolve({
          isAuth: true,
          user: { id: 1, userName: 'Иван', password: '12345' },
          isAdmin: true,
        }),
    })),
    false,
  ],
  useLazyCheckIsAdminQuery: () => [jest.fn().mockResolvedValue({ data: { isAdmin: true } })],
}));

describe('-> Тест LogIn', () => {
  test('Проверка возможности входа и редиректа на главную страницу', async () => {
    render(
      <Provider store={store}>
        <MemoryRouter>
          <LogIn />
        </MemoryRouter>
      </Provider>
    );

    const loginField = screen.getByTestId('login');
    const passwordField = screen.getByTestId('password');
    await userEvent.type(loginField, 'Иван');
    await userEvent.type(passwordField, '12345');
    fireEvent.click(screen.getByText('Войти'));

    await waitFor(() => {
      expect(mockNavigateFn).toHaveBeenCalledWith('/');
      expect(screen.queryByText('Пароль не может быть меньше 5 символов')).not.toBeInTheDocument();
      expect(screen.queryByText('Пароль не может быть меньше 1 символа')).not.toBeInTheDocument();
    });
  });

  test('При коротком имени показывает ошибку', async () => {
    render(
      <Provider store={store}>
        <MemoryRouter>
          <LogIn />
        </MemoryRouter>
      </Provider>
    );
    const passwordField = screen.getByTestId('password');
    await userEvent.type(passwordField, '12345');
    fireEvent.click(screen.getByText('Войти'));
    await waitFor(() => {
      expect(screen.getByText(/Имя пользователя не может быть меньше/)).toBeInTheDocument();
    });
  });

  test('При коротком пароле показывает ошибку', async () => {
    render(
      <Provider store={store}>
        <MemoryRouter>
          <LogIn />
        </MemoryRouter>
      </Provider>
    );
    const passwordField = screen.getByTestId('password');
    await userEvent.type(passwordField, '123');
    fireEvent.click(screen.getByText('Войти'));
    await waitFor(() => {
      expect(screen.getByText(/Пароль не может быть меньше/)).toBeInTheDocument();
    });
  });
});

import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { AdminRoute } from './AdminRoute';
import { store } from '@/app/store';

describe('-> Тест компонента AdminRoute', () => {
  test('Пользователь с админ правами - компонент отображает children', () => {
    render(
      <Provider store={store}>
        <AdminRoute isAdmin={true}>
          <div>Настройки админа</div>
        </AdminRoute>
      </Provider>
    );
    expect(screen.getByText('Настройки админа')).toBeInTheDocument();
  });

  test('Пользователь рабочий - компонент отображает настройки рабочего', () => {
    render(
      <Provider store={store}>
        <AdminRoute isAdmin={false} forWorker={<div>Настройки рабочего</div>}>
          <div>Настройки админа</div>
        </AdminRoute>
      </Provider>
    );
    expect(screen.getByText('Настройки рабочего')).toBeInTheDocument();
    expect(screen.queryByText('Настройки админа')).not.toBeInTheDocument();
  });

  test('Пользователь не админ - компонент не отображает children', () => {
    render(
      <MemoryRouter>
        <Provider store={store}>
          <AdminRoute isAdmin={false}>
            <div>Настройки админам</div>
          </AdminRoute>
        </Provider>
      </MemoryRouter>
    );
    expect(screen.queryByText('Настройки админа')).not.toBeInTheDocument();
  });
});

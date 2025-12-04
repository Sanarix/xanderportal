import { render, screen } from '@testing-library/react';
import { IUser } from 'types/user';
import { Header } from './Header';
import { useAppSelector } from '@/app/hooks';

jest.mock('@/app/hooks', () => ({
  useAppSelector: jest.fn(),
  useAppDispatch: jest.fn().mockReturnValue(jest.fn()),
}));

jest.mock('@/components/DebtInfo/DebtInfo', () => ({
  DebtInfo: () => <div data-testid="debt" />,
}));

const user = { userName: 'Пользователь' };

describe('-> Тест компонента Header', () => {
  test('Пользователь не авторизован, ничего не будет выведено', () => {
    (useAppSelector as unknown as jest.Mock).mockReturnValue(false);
    render(<Header isUser={false} user={user as IUser} />);
    expect(screen.queryByText('Пользователь')).not.toBeInTheDocument();
  });

  test('Пользователь авторизован, но не является админом, покажет только имя пользователя и не покажет данные для админа', () => {
    (useAppSelector as unknown as jest.Mock).mockReturnValue(false);
    render(<Header isUser={true} user={user as IUser} />);
    expect(screen.getByText('Пользователь')).toBeInTheDocument();
    expect(screen.queryByTestId('debt')).not.toBeInTheDocument();
  });

  test('Пользователь авторизован и является админом, компонент выводит имя и информацию для админа', () => {
    (useAppSelector as unknown as jest.Mock).mockReturnValue(true);
    render(<Header isUser={true} user={user as IUser} />);
    expect(screen.getByText('Пользователь')).toBeInTheDocument();
    expect(screen.getByTestId('debt')).toBeInTheDocument();
  });
});

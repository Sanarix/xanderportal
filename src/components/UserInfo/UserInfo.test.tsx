import { render, screen } from '@testing-library/react';
import { UserInfo } from './UserInfo';

jest.mock('@/app/hooks', () => ({
  useAppDispatch: jest.fn().mockReturnValue(jest.fn()),
}));

describe('-> Тест компонента UserInfo', () => {
  test('Компонент отображает имя', () => {
    render(<UserInfo userName={'Пользователь'} />);
    expect(screen.getByText('Пользователь')).toBeInTheDocument();
  });
});

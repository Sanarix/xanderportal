import { render, screen } from '@testing-library/react';
import { SubHeader } from './SubHeader';

jest.mock('@/components/NavButtons/AdminNavButtons/AdminNavButtons', () => ({
  AdminNavButtons: jest.fn(() => <div>Кнопки админа</div>),
}));

describe('-> Тест компонента SubHeader', () => {
  test('Если isUser = false - не выводит кнопки', () => {
    render(<SubHeader isUser={false} isAdmin={true} />);

    expect(screen.queryByText('Кнопки админа')).not.toBeInTheDocument();
  });

  test('Если isUser = true и isAdmin = true, покажет кнопки админа', () => {
    render(<SubHeader isUser={true} isAdmin={true} />);

    expect(screen.getByText('Кнопки админа')).toBeInTheDocument();
  });
});

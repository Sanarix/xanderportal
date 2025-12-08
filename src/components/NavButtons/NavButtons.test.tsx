import { render, screen } from '@testing-library/react';
import { NavButtons } from './NavButtons';

jest.mock('./AdminNavButtons/AdminNavButtons', () => ({
  AdminNavButtons: jest.fn(() => <div>Кнопки админа</div>),
}));

jest.mock('./WorkerNavButtons/WorkerNavButtons', () => ({
  WorkerNavButtons: jest.fn(() => <div>Кнопки рабочего</div>),
}));

describe('-> Тест компонента NavButtons', () => {
  test('isAdmin = true - отображаются кнопки админа', () => {
    render(<NavButtons isAdmin={true} />);

    expect(screen.getByText('Кнопки админа')).toBeInTheDocument();
  });
  test('isAdmin = false - отображаются кнопки рабочего', () => {
    render(<NavButtons isAdmin={false} />);

    expect(screen.getByText('Кнопки рабочего')).toBeInTheDocument();
  });
});

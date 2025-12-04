import { fireEvent, render, screen } from '@testing-library/react';
import { Menu } from './Menu';

let navButtonsProps: { isAdmin: boolean } | null = null;

jest.mock('@/components/NavButtons', () => ({
  NavButtons: (props: { isAdmin: boolean } | null) => {
    navButtonsProps = props;
    return null;
  },
}));

describe('-> Тест компонента Menu', () => {
  test('Компонент отображает NavButtons в зависимости от состояния isAdmin', () => {
    render(<Menu isAdmin={false} />);
    fireEvent.click(screen.getByTestId('menu-icon'));
    expect(navButtonsProps).toEqual({ isAdmin: false });
  });
});

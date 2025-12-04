import { render, screen } from '@testing-library/react';
import { IProduct } from 'types/item';
import AdminsWorkList from './AdminsWorkList';

describe('-> Тест компонента AdminsWorkList', () => {
  test('Компонент отображает заголовок и список', () => {
    const planner = [
      { id: 1, product_name: 'Серебро', count: 5 },
      { id: 2, product_name: 'Золото', count: 10 },
    ];
    render(<AdminsWorkList header={'Заголовок'} planner={planner as IProduct[]} />);
    expect(screen.getByText('Заголовок')).toBeInTheDocument();
    expect(screen.getByText('Серебро')).toBeInTheDocument();
    expect(screen.getByText('Золото')).toBeInTheDocument();
  });

  test('Без данных отображаются заголовки таблицы', () => {
    render(<AdminsWorkList header={''} planner={[]} />);
    expect(screen.getByText('Наименование')).toBeInTheDocument();
    expect(screen.getByText('Кол-во')).toBeInTheDocument();
  });
});

import { useEffect, useState } from 'react';
import { SERVER_URL } from '../../constants/server';

export function DebtInfo() {
  const [debt, setDebt] = useState(0);
  useEffect(() => {
    try {
      fetch(`${SERVER_URL}/users/getDebt`)
        .then((data) => data.json())
        .then((debt) => setDebt(debt.salary));
    } catch (e) {
      console.log('Не удалось выполнить запрос на получение задолженности');
    }
  }, [debt]);
  return (
    <div className="debt-info">
      <span>Долг: </span>
      <span className="debt-info__amount">{debt}</span> <span>руб.</span>
    </div>
  );
}

import { useGetDebtQuery } from '@/features/debt/debtSlice';

export function DebtInfo() {
  const { data: debt2 } = useGetDebtQuery(null);
  return (
    <div className="debt-info">
      <span>Долг: </span>
      <span className="debt-info__amount">{debt2?.salary | 0}</span> <span>руб.</span>
    </div>
  );
}

import { useGetDebtQuery } from "@/features/salary/salarySlice";

export function DebtInfo() {
  const { data: debt } = useGetDebtQuery(null) ?? { data: null };
  return (
    <div className="debt-info">
      <span>Долг: </span>
      <span className="debt-info__amount">{debt?.salary || 0}</span> <span>руб.</span>
    </div>
  );
}

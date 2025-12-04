import { Button, ButtonProps, Card, CardProps, Paper, Typography, styled } from '@mui/material';
import { teal } from '@mui/material/colors';
import { PaymentsForm } from './components';
import { useAppDispatch } from '@/app/hooks';
import { useCalculateSalaryMutation, useUpdateDebtsMutation, lastUpdateChanged } from '@/features/salary/salarySlice';
import { useGetWorkersListQuery } from '@/features/users/usersSlice';

export function Payments() {
  const { data, isLoading } = useGetWorkersListQuery(null);
  const [calculateSalary, { isLoading: isLoadingCalculateSalary }] = useCalculateSalaryMutation();
  const [updateDebts, { isLoading: isLoadingUpdateDebts }] = useUpdateDebtsMutation();
  const dispatch = useAppDispatch();

  const CalculateButton = styled(Button)<ButtonProps>(({ disabled }) => ({
    color: 'black',
    border: disabled ? '2px solid grey' : `2px solid ${teal[500]}`,
    width: '30%',
    alignSelf: 'center',
  }));

  const FormCard = styled(Card)<CardProps>(() => ({
    display: 'flex',
    flexDirection: 'column',
    marginTop: '2em',
    marginBottom: '2em',
    padding: '2em',
  }));

  const handleCalculateSalary = async () => {
    const nowIso = new Date();
    const nowReadable = nowIso.toLocaleString('ru-RU', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    await calculateSalary(null);
    dispatch(lastUpdateChanged(nowReadable));
  };

  return (
    <Paper>
      <Typography variant="h3" align="center">
        Страница оплаты
      </Typography>
      <PaymentsForm
        data={data}
        calculateSalary={handleCalculateSalary}
        isLoading={isLoading}
        isLoadingCalculateSalary={isLoadingCalculateSalary}
        FormCard={FormCard}
        CalculateButton={CalculateButton}
        updateDebts={updateDebts}
        isLoadingUpdateDebts={isLoadingUpdateDebts}
      />
    </Paper>
  );
}

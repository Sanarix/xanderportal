import { Box, Button, ButtonProps, Card, CardProps, Container, Paper, Typography, styled } from '@mui/material';
import { teal } from '@mui/material/colors';
import { PaymentsForm } from './components';
import { useCalculateSalaryMutation, useUpdateDebtsMutation } from '@/features/salary/salarySlice';
import { useGetWorkersListQuery } from '@/features/users/usersSlice';

export function Payments() {
  const { data, isLoading } = useGetWorkersListQuery(null);
  const [calculateSalary, { isLoading: isLoadingCalculateSalary }] = useCalculateSalaryMutation();
  const [updateDebts, { isLoading: isLoadingUpdateDebts }] = useUpdateDebtsMutation();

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

  return (
    <Container>
      <Box>
        <Typography variant="h3" align="center">
          Страница оплаты
        </Typography>
        <Paper sx={{ display: 'flex', justifyContent: 'center' }}>
          <Box display={'flex'} sx={{ flexDirection: 'column', justifyContent: 'center', width: '80%' }}>
            <PaymentsForm
              data={data}
              calculateSalary={() => calculateSalary(null)}
              isLoading={isLoading}
              isLoadingCalculateSalary={isLoadingCalculateSalary}
              FormCard={FormCard}
              CalculateButton={CalculateButton}
              updateDebts={updateDebts}
              isLoadingUpdateDebts={isLoadingUpdateDebts}
            />
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}

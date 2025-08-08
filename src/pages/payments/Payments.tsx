import { Box, BoxProps, Button, ButtonProps, Container, Input, Paper, Typography, styled } from '@mui/material';
import { teal } from '@mui/material/colors';
import { useCalculateSalaryMutation } from '@/features/salary/salarySlice';

export function Payments() {
  const [calculateSalary] = useCalculateSalaryMutation();

  const handleCalculateSalary = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    calculateSalary(null);
  };

  const CalculateButton = styled(Button)<ButtonProps>(() => ({
    color: 'black',
    border: `2px solid ${teal[500]}`,
  }));

  const FormBox = styled(Box)<BoxProps>(() => ({
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '2em',
    marginBottom: '2em',
  }));

  const FormInput = styled(Input)(() => ({
    border: `2px solid ${teal[500]}`,
    padding: '0.2em',
  }));

  function handleSubmit() {
    return;
  }

  return (
    <Container>
      <Box>
        <Typography variant="h3" align="center">
          Страница оплаты
        </Typography>
        <Paper sx={{ display: 'flex', justifyContent: 'center' }}>
          <Box display={'flex'} sx={{ flexDirection: 'column', justifyContent: 'center', width: '50%' }}>
            <form onSubmit={handleSubmit}>
              <FormBox>
                <CalculateButton
                  onClick={(e) => {
                    handleCalculateSalary(e);
                  }}>
                  Подсчитать
                </CalculateButton>
                <Typography>Подсчитать зарплату всем рабочим</Typography>
              </FormBox>
              <FormBox>
                <FormInput placeholder="Сумма" type={'number'} disableUnderline={true}></FormInput>
                <Typography>Сумма для начисления</Typography>
              </FormBox>
              <Button>Выплатить</Button>
              <FormBox>
                {/*TODO отображать строки рабочих с отображением долга и возможностью оплаты для каждого отдельного рабочего*/}
              </FormBox>
            </form>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}

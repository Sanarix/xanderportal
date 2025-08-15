import {
  Box,
  Button,
  ButtonProps,
  Card,
  CardProps,
  Checkbox,
  CircularProgress,
  Container,
  FormControlLabel,
  Paper,
  Typography,
  styled,
} from '@mui/material';
import { teal } from '@mui/material/colors';
import { ChangeEvent, useState } from 'react';
import { IWorker } from '@/types/user';
import { useCalculateSalaryMutation } from '@/features/salary/salarySlice';
import { useGetWorkersListQuery } from '@/features/users/usersSlice';

export function Payments() {
  const [calculateSalary, { isLoading: isLoadingCalculateSalary }] = useCalculateSalaryMutation();
  const { data, isLoading } = useGetWorkersListQuery(null);
  const [distributeAll, setDistributeAll] = useState<boolean>(false);
  const [checkedWorkers, setCheckedWorkers] = useState<{ [key: number]: boolean }>({});

  const handleCalculateSalary = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    calculateSalary(null);
  };

  const handleDistributeAllChange = (event: ChangeEvent<HTMLInputElement>, checked: boolean) => {
    setDistributeAll(checked);

    const newChecked: { [key: number]: boolean } = {};
    if (checked && data) {
      data.forEach((worker: IWorker) => {
        newChecked[worker.id] = true;
      });
    } else {
      data.forEach((worker: IWorker) => {
        newChecked[worker.id] = false;
      });
    }
    setCheckedWorkers(newChecked);
  };

  const handleWorkerCheckboxChange = (workerId: number) => (event: ChangeEvent<HTMLInputElement>, checked: boolean) => {
    setCheckedWorkers((prev) => ({
      ...prev,
      [workerId]: checked,
    }));
  };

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
          <Box display={'flex'} sx={{ flexDirection: 'column', justifyContent: 'center', width: '80%' }}>
            <form onSubmit={handleSubmit}>
              <FormCard>
                <Box sx={{ display: 'flex', justifyContent: 'space-around' }}>
                  <Typography variant="h5">Шаг 1 - Подсчитать зарплату всем рабочим</Typography>
                  <CalculateButton
                    disabled={isLoadingCalculateSalary}
                    onClick={(e) => {
                      handleCalculateSalary(e);
                    }}>
                    Подсчитать
                  </CalculateButton>
                </Box>
              </FormCard>
              <FormCard>
                <Typography variant="h5">Шаг 2 - Назначить выплаты</Typography>
                <Box>
                  {isLoading && <CircularProgress />}
                  {!isLoading && !data && <Typography>Не удалось обнаружить работников</Typography>}
                  {data && (
                    <FormControlLabel
                      checked={distributeAll}
                      control={<Checkbox />}
                      label={'Распределить всем'}
                      onChange={(event, checked) =>
                        handleDistributeAllChange(event as ChangeEvent<HTMLInputElement>, checked)
                      }
                    />
                  )}
                  {data &&
                    data.map((worker: IWorker) => {
                      return (
                        <Box key={worker.id}>
                          <FormControlLabel
                            checked={!!checkedWorkers[worker.id]}
                            control={<Checkbox />}
                            label={worker.userName}
                            onChange={(event, checked) =>
                              handleWorkerCheckboxChange(worker.id)(event as ChangeEvent<HTMLInputElement>, checked)
                            }
                          />
                        </Box>
                      );
                    })}
                </Box>
              </FormCard>
              <FormCard>
                <Typography variant="h5">Шаг 3 - Произвести оплату</Typography>
                <Button>Оплатить {'500 руб'}</Button>
              </FormCard>
            </form>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}

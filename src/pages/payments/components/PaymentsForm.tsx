import { Box, Typography, FormControlLabel, Checkbox, TextField, Button } from '@mui/material';
import { teal } from '@mui/material/colors';
import React, { useState, ChangeEvent, useEffect } from 'react';
import { Loader } from 'components/Loader';
import { IWorker } from 'types/user';

interface PaymentsFormProps {
  data: IWorker[] | null;
  calculateSalary: () => void;
  isLoading: boolean;
  isLoadingCalculateSalary: boolean;
  CalculateButton: React.ElementType;
  FormCard: React.ElementType;
}

export const PaymentsForm = React.memo(
  ({ data, calculateSalary, isLoading, isLoadingCalculateSalary, CalculateButton, FormCard }: PaymentsFormProps) => {
    const [checkedWorkers, setCheckedWorkers] = useState<{ [key: number]: boolean }>({});
    const [workerPayments, setWorkerPayments] = useState<{ [key: number]: string }>({});
    const [calculatedPayments, setCalculatedPayments] = useState(0);
    const handleCalculateSalary = () => {
      calculateSalary();
    };
    const getPayments = () => {
      const result = Object.entries(workerPayments)
        .filter(([key]) => checkedWorkers[Number(key)] === true)
        .reduce((sum, [_, payment]) => {
          return (sum += Number(payment));
        }, 0);
      setCalculatedPayments(result);
    };
    const handleWorkerCheckboxChange =
      (workerId: number) => (event: ChangeEvent<HTMLInputElement>, checked: boolean) => {
        setCheckedWorkers((prev) => ({
          ...prev,
          [workerId]: checked,
        }));
      };
    const handleWorkerInputChange = (workerId: number) => (e: ChangeEvent<HTMLInputElement>) => {
      setWorkerPayments((prev) => ({
        ...prev,
        [workerId]: e.target.value,
      }));
    };

    useEffect(() => {
      getPayments();
    }, [workerPayments]);

    return (
      <form>
        <FormCard>
          <Box sx={{ display: 'flex', justifyContent: 'space-around' }}>
            <Typography variant="h5">Шаг 1 - Подсчитать зарплату всем рабочим</Typography>
            <CalculateButton
              disabled={isLoadingCalculateSalary}
              onClick={() => {
                handleCalculateSalary();
              }}>
              Подсчитать
            </CalculateButton>
          </Box>
        </FormCard>
        <FormCard>
          <Typography variant="h5">Шаг 2 - Назначить выплаты</Typography>
          <Box>
            {isLoading && <Loader />}
            {!isLoading && !data && <Typography>Не удалось обнаружить работников</Typography>}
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
                    {checkedWorkers[worker.id] && (
                      <TextField
                        sx={{
                          '& input[type=number]': {
                            // Удаление стрелок для Chrome, Safari
                            MozAppearance: 'textfield',
                            appearance: 'textfield',
                            '&::-webkit-inner-spin-button, &::-webkit-outer-spin-button': {
                              display: 'none',
                            },
                          },
                        }}
                        autoComplete="off"
                        type="number"
                        placeholder={String(worker.salary)}
                        value={workerPayments[worker.id] || ''}
                        onChange={handleWorkerInputChange(worker.id)}
                        id={String(worker.id)}
                      />
                    )}
                  </Box>
                );
              })}
          </Box>
        </FormCard>
        <FormCard>
          <Typography variant="h5">Шаг 3 - Произвести оплату</Typography>
          <Button disabled={calculatedPayments === 0}>Оплатить {calculatedPayments} руб.</Button>
        </FormCard>
      </form>
    );
  }
);

PaymentsForm.displayName = 'PaymentsForm';

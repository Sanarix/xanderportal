import { Box, Typography, FormControlLabel, Checkbox, TextField, Button } from '@mui/material';
import React, { useState, ChangeEvent, useEffect } from 'react';
import { Loader } from 'components/Loader';
import { IWorker } from 'types/user';

interface PaymentsFormProps {
  data: IWorker[] | null;
  calculateSalary: () => void;
  isLoading: boolean;
  isLoadingCalculateSalary: boolean;
  isLoadingUpdateDebts: boolean;
  CalculateButton: React.ElementType;
  FormCard: React.ElementType;
  updateDebts: (transactions: { workerId: number; amount: number }[]) => void;
}

export const PaymentsForm = React.memo(
  ({
    data,
    isLoading,
    isLoadingCalculateSalary,
    isLoadingUpdateDebts,
    CalculateButton,
    FormCard,
    calculateSalary,
    updateDebts,
  }: PaymentsFormProps) => {
    const [workers, setWorkers] = useState<{ workerId: number; checked: boolean; amount: number }[]>([]);

    const [calculatedPayments, setCalculatedPayments] = useState(0);

    const getPayments = () => {
      const workersToPay = workers.filter((worker) => worker.checked === true);
      const result = workersToPay.reduce((sum, worker) => {
        return (sum += worker.amount);
      }, 0);
      setCalculatedPayments(result);
    };

    const handleWorkerCheckboxChange =
      (workerId: number) => (event: ChangeEvent<HTMLInputElement>, checked: boolean) => {
        setWorkers((prev) => prev.map((worker) => (worker.workerId === workerId ? { ...worker, checked } : worker)));
      };

    const handleWorkerInputChange = (workerId: number) => (e: ChangeEvent<HTMLInputElement>) => {
      setWorkers((prev) =>
        prev.map((worker) => (worker.workerId === workerId ? { ...worker, amount: Number(e.target.value) } : worker))
      );
    };

    const handleClick = () => {
      const workersToPay = workers.filter((worker) => worker.checked === true);
      updateDebts(workersToPay);
      setWorkers((prev) =>
        prev.map((worker) => ({
          ...worker,
          checked: false,
          amount: 0,
        }))
      );
      setCalculatedPayments(0);
    };

    useEffect(() => {
      getPayments();
    }, [workers]);

    useEffect(() => {
      if (data) {
        setWorkers([]);
        data.map((worker: IWorker) => {
          setWorkers((prev) => [...prev, { workerId: worker.id, checked: false, amount: 0 }]);
        });
      }
    }, [data, isLoadingUpdateDebts]);

    return (
      <form>
        <FormCard>
          <Box sx={{ display: 'flex', justifyContent: 'space-around' }}>
            <Typography variant="h5">Шаг 1 - Подсчитать зарплату всем рабочим</Typography>
            <CalculateButton
              disabled={isLoadingCalculateSalary}
              onClick={() => {
                calculateSalary();
              }}>
              Подсчитать
            </CalculateButton>
          </Box>
        </FormCard>
        <FormCard>
          <Typography variant="h5" mb={'1em'}>
            Шаг 2 - Назначить выплаты
          </Typography>
          <Box>
            {isLoading && <Loader />}
            {!isLoading && !data && <Typography>Не удалось обнаружить работников</Typography>}
            {data &&
              data.map((worker: IWorker) => {
                const workerData = workers.find((element) => element.workerId === worker.id);
                return (
                  <Box key={worker.id}>
                    <FormControlLabel
                      checked={workerData?.checked || false}
                      control={<Checkbox />}
                      label={worker.userName}
                      onChange={(event, checked) =>
                        handleWorkerCheckboxChange(worker.id)(event as ChangeEvent<HTMLInputElement>, checked)
                      }
                    />
                    {workerData?.checked && (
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
                        value={workerData?.amount || ''}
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
          <Typography variant="h5" mb={'2em'}>
            Шаг 3 - Произвести оплату
          </Typography>
          <Button variant="contained" color="success" disabled={calculatedPayments === 0} onClick={handleClick}>
            {!isLoadingUpdateDebts && `Оплатить ${calculatedPayments} руб.`}
            {isLoadingUpdateDebts && <Loader />}
          </Button>
        </FormCard>
      </form>
    );
  }
);

PaymentsForm.displayName = 'PaymentsForm';

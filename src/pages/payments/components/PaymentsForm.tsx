import { Box, Typography, FormControlLabel, Checkbox, TextField, Button, Stack, FormHelperText } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import React, { useState, ChangeEvent, useEffect } from 'react';
import { Loader } from '@/components/Loader';
import { IWorker } from '@/types/user';
import { useAppSelector } from '@/app/hooks';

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
    const lastUpdate = useAppSelector((state) => state.salary.lastUpdate);

    const isMobile = useMediaQuery('(max-width: 600px)');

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
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              flexDirection: { xs: 'column', sm: 'column', md: 'row' },
            }}>
            <Typography variant="h5" sx={{ marginBottom: { xs: '2em', sm: '2em', md: '0' } }}>
              Шаг 1 - Подсчитать зарплату всем рабочим
            </Typography>
            <Stack sx={{ width: { xs: '90%', sm: '90%', md: '30%' } }}>
              <CalculateButton
                disabled={isLoadingCalculateSalary}
                sx={{ width: '100%' }}
                onClick={() => {
                  calculateSalary();
                }}>
                Подсчитать
              </CalculateButton>
              <FormHelperText sx={{ mt: 1, fontSize: '0.75rem', color: 'text.secondary', alignSelf: 'center' }}>
                Последний подсчёт: {lastUpdate || 'Неизвестно'}
              </FormHelperText>
            </Stack>
          </Box>
        </FormCard>
        <FormCard>
          <Typography variant="h5" mb={'1em'}>
            Шаг 2 - Назначить выплаты
          </Typography>
          <Stack>
            {isLoading && <Loader />}
            {!isLoading && !data && <Typography>Не удалось обнаружить работников</Typography>}
            {data &&
              data.map((worker: IWorker) => {
                const workerData = workers.find((element) => element.workerId === worker.id);
                return (
                  <Box
                    key={worker.id}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignSelf: { sm: 'center', md: 'flex-start' },
                      width: { sm: '100%', md: '35%' },
                    }}>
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
                          width: '60%',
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
          </Stack>
        </FormCard>
        <FormCard>
          <Typography variant="h5" mb={'2em'}>
            Шаг 3 - Произвести оплату
          </Typography>
          <Button
            sx={{ width: isMobile ? '70%' : '50%', height: '4em', alignSelf: 'center' }}
            variant="contained"
            color="success"
            disabled={calculatedPayments === 0}
            onClick={handleClick}>
            {!isLoadingUpdateDebts && `Оплатить ${calculatedPayments} руб.`}
            {isLoadingUpdateDebts && <Loader />}
          </Button>
        </FormCard>
      </form>
    );
  }
);

PaymentsForm.displayName = 'PaymentsForm';

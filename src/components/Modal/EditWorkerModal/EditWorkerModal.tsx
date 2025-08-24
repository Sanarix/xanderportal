import { Box, Button, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { IWorker } from '@/types/user';

interface IEditWorkerModalProps {
  worker: IWorker;
  onClose: () => void;
}

export function EditWorkerModal({ worker, onClose }: IEditWorkerModalProps) {
  const [workerName, setWorkerName] = useState(worker.userName);
  const [workerPass, setWorkerPass] = useState(worker.password);
  const handleChangeWorkerName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWorkerName(e.target.value);
  };
  const handleChangeWorkerPass = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWorkerPass(e.target.value);
  };
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-around',
        alignContent: 'center',
        height: '100%',
      }}>
      <Typography align="center" variant="h5">
        Редактировать профиль рабочего
      </Typography>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-around',
          alignContent: 'center',
          height: '80%',
        }}>
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <TextField
            label={'Имя рабочего (логин)'}
            autoComplete="off"
            value={workerName}
            onChange={handleChangeWorkerName}></TextField>
          <TextField
            sx={{
              '& input[type=number]': {
                MozAppearance: 'textfield', // Firefox
                WebkitAppearance: 'none', // Chrome, Safari, Edge
                appearance: 'none',
                '&::-webkit-inner-spin-button, &::-webkit-outer-spin-button': {
                  display: 'none',
                },
              },
            }}
            autoComplete="off"
            label={'Пароль'}
            type="number"
            value={workerPass}
            onChange={handleChangeWorkerPass}></TextField>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-around' }}>
          <Button variant="contained" color="success" sx={{ width: '40%' }}>
            Добавить
          </Button>
          <Button variant="contained" color="primary" onClick={onClose} sx={{ width: '40%' }}>
            Отменить
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

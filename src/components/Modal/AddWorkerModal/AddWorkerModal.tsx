import { Box, Typography, TextField, Button } from '@mui/material';
import { useState } from 'react';
import { useAddWorkerMutation } from '@/features/users/usersSlice';

interface IAddWorkerModal {
  onClose: () => void;
}

export function AddWorkerModal({ onClose }: IAddWorkerModal) {
  const [workerName, setWorkerName] = useState('');
  const [workerPass, setWorkerPass] = useState<string>('');
  const [addWorker] = useAddWorkerMutation();
  const handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWorkerName(e.target.value);
  };
  const handleChangePass = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWorkerPass(e.target.value);
  };
  const handleCreateWorker = async () => {
    //Проверка на пустые строки
    if (!workerName || !workerPass) {
      return;
    }
    //Проверка на соответствие требованиям пароля
    if (workerPass.length < 6) {
      return;
    }
    const newWorker = {
      userName: workerName,
      password: workerPass,
    };
    await addWorker(newWorker).then(() => {
      onClose();
    });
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
        Добавить рабочего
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
            value={workerName}
            onChange={handleChangeName}
            autoComplete="off"></TextField>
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
            value={workerPass}
            onChange={handleChangePass}
            type="number"></TextField>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-around' }}>
          <Button variant="contained" color="success" sx={{ width: '40%' }} onClick={handleCreateWorker}>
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

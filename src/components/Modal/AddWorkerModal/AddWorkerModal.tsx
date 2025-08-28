import { Box, Typography, TextField, Button, Stack, Divider } from '@mui/material';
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
    if (workerPass.length < 5) {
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
      <Typography align="center" variant="h5" mb={'1em'}>
        Создание аккаунта
      </Typography>
      <Box>
        <Stack spacing={2} sx={{ mb: 2 }}>
          <TextField
            label={'Имя (логин)'}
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
            label={'Пароль (не менее 5 символов)'}
            value={workerPass}
            onChange={handleChangePass}
            type="number"></TextField>
        </Stack>
        <Stack spacing={2} direction="column">
          <Button variant="contained" color="primary" onClick={handleCreateWorker}>
            Создать аккаунт
          </Button>
          <Divider />
          <Button variant="outlined" color="error" onClick={onClose}>
            Отмена
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}

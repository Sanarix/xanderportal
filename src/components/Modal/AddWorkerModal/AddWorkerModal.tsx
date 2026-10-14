import { Alert, Box, Typography, TextField, Button, Stack, Divider } from '@mui/material';
import { useState } from 'react';
import { useAddWorkerMutation } from '@/features/users/usersSlice';
import { getApiErrorMessage } from '@/utils/apiError';

interface IAddWorkerModal {
  onClose: () => void;
}

export function AddWorkerModal({ onClose }: IAddWorkerModal) {
  const [workerName, setWorkerName] = useState('');
  const [workerPass, setWorkerPass] = useState<string>('');
  const [loginError, setLoginError] = useState(false);
  const [loginErrorMessage, setLoginErrorMessage] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [passwordErrorMessage, setPasswordErrorMessage] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [addWorker] = useAddWorkerMutation();
  const handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWorkerName(e.target.value);
  };
  const handleChangePass = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWorkerPass(e.target.value);
  };
  const handleCreateWorker = async () => {
    if (!workerName || !workerPass) {
      return;
    }

    if (workerName.length < 2) {
      setLoginError(true);
      setLoginErrorMessage('Имя не может быть меньше двух символов');
      return;
    }

    if (workerPass.length < 5) {
      setPasswordError(true);
      setPasswordErrorMessage('Пароль не может быть меньше 5 символов');
      return;
    }
    const newWorker = {
      userName: workerName,
      password: workerPass,
    };

    try {
      await addWorker(newWorker).unwrap();
      onClose();
    } catch (error) {
      setSubmitError(getApiErrorMessage(error));
    }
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
            autoComplete="off"
            error={loginError}
            helperText={loginErrorMessage}></TextField>
          <TextField
            sx={{
              '& input[type=number]': {
                MozAppearance: 'textfield',
                WebkitAppearance: 'none',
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
            type="number"
            error={passwordError}
            helperText={passwordErrorMessage}></TextField>
        </Stack>
        {submitError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {submitError}
          </Alert>
        )}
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

import { Alert, Box, Button, Divider, Stack, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { IWorker } from '@/types/user';
import { useEditWorkerMutation, useDeleteWorkerMutation } from '@/features/users/usersSlice';
import { getApiErrorMessage } from '@/utils/apiError';

interface IEditWorkerModalProps {
  worker: IWorker;
  onClose: () => void;
}

export function EditWorkerModal({ worker, onClose }: IEditWorkerModalProps) {
  const [workerName, setWorkerName] = useState(worker.userName);
  const [workerPass, setWorkerPass] = useState(worker.password ?? '');
  const [changedFields, setChangedFields] = useState<{ name: boolean; pass: boolean }>({ name: false, pass: false });
  const [loginError, setLoginError] = useState(false);
  const [loginErrorMessage, setLoginErrorMessage] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [passwordErrorMessage, setPasswordErrorMessage] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [editWorker] = useEditWorkerMutation();
  const [deleteWorker] = useDeleteWorkerMutation();
  const handleChangeWorkerName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWorkerName(e.target.value);
    setChangedFields((prev) => ({ ...prev, name: true }));
  };
  const handleChangeWorkerPass = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWorkerPass(e.target.value);
    setChangedFields((prev) => ({ ...prev, pass: true }));
  };

  const handleEditWorker = async (worker: IWorker) => {
    interface IEditedWorker {
      userId: number;
      userName: undefined | string;
      password: undefined | string;
    }
    const editedWorker: IEditedWorker = {
      userId: worker.id,
      userName: worker.userName,
      password: undefined,
    };

    if (changedFields.name) {
      if (workerName.length < 2) {
        setLoginError(true);
        setLoginErrorMessage('Имя не может быть меньше двух символов');
        return;
      } else {
        setLoginError(false);
        setLoginErrorMessage('');
      }
      editedWorker.userName = workerName;
    }

    if (changedFields.pass) {
      if (workerPass.length < 5) {
        setPasswordError(true);
        setPasswordErrorMessage('Пароль не должен быть меньше 5 символов');
        return;
      } else {
        setPasswordError(false);
        setPasswordErrorMessage('');
      }
      editedWorker.password = workerPass;
    }

    if (!changedFields.name && !changedFields.pass) {
      onClose();
      return;
    }

    try {
      await editWorker(editedWorker).unwrap();
      onClose();
    } catch (error) {
      setSubmitError(getApiErrorMessage(error));
    }
  };

  const handleDeleteWorker = async (worker: IWorker) => {
    try {
      await deleteWorker(worker.id).unwrap();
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
        p: 2,
      }}>
      <Typography align="center" variant="h5" mb="1em">
        Редактировать профиль рабочего
      </Typography>
      <Box>
        <Stack spacing={2} sx={{ mb: 2 }}>
          <TextField
            label={'Имя (логин)'}
            error={loginError}
            helperText={loginErrorMessage}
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
            error={passwordError}
            helperText={passwordErrorMessage}
            autoComplete="off"
            label={'Пароль'}
            type="number"
            value={workerPass}
            onChange={handleChangeWorkerPass}></TextField>
        </Stack>
        {submitError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {submitError}
          </Alert>
        )}
        <Stack spacing={2} direction="column">
          <Button variant="contained" color="primary" onClick={() => handleEditWorker(worker)}>
            Сохранить изменения
          </Button>
          <Divider />
          <Button
            variant="outlined"
            color="error"
            onClick={() => {
              handleDeleteWorker(worker);
            }}>
            Удалить аккаунт
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}

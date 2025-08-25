import { Box, Button, Divider, Stack, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { IWorker } from '@/types/user';
import { useEditWorkerMutation, useDeleteWorkerMutation } from '@/features/users/usersSlice';

interface IEditWorkerModalProps {
  worker: IWorker;
  onClose: () => void;
}

export function EditWorkerModal({ worker, onClose }: IEditWorkerModalProps) {
  const [workerName, setWorkerName] = useState(worker.userName);
  const [workerPass, setWorkerPass] = useState(worker.password);
  const [changedFields, setChangedFields] = useState<{ name: boolean; pass: boolean }>({ name: false, pass: false });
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
      editedWorker.userName = workerName;
    }

    if (changedFields.pass) {
      editedWorker.password = workerPass;
    }

    if (!changedFields.name && !changedFields.pass) {
      onClose();
      return;
    }

    await editWorker(editedWorker).then(() => {
      onClose();
    });
  };

  const handleDeleteWorker = async (worker: IWorker) => {
    await deleteWorker(worker.id).then(() => {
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
        p: 2,
      }}>
      <Typography align="center" variant="h5" mb="1em">
        Редактировать профиль рабочего
      </Typography>
      <Box>
        <Stack spacing={2} sx={{ mb: 2 }}>
          <TextField
            label={'Имя (логин)'}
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
        </Stack>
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

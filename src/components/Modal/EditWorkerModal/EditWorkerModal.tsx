import { Box, Button, TextField, Typography } from '@mui/material';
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
      userName: undefined,
      password: undefined,
    };

    if (changedFields.name) {
      editedWorker.userName = workerName;
    }

    if (changedFields.pass) {
      editedWorker.password = workerPass;
    }

    if (!changedFields.name && !changedFields.pass) {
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
          <Button variant="contained" color="success" sx={{ width: '40%' }} onClick={() => handleEditWorker(worker)}>
            Редактировать
          </Button>
          <Button variant="contained" color="primary" onClick={onClose} sx={{ width: '40%' }}>
            Отменить
          </Button>
        </Box>
        <Button
          variant="contained"
          color="error"
          onClick={() => {
            handleDeleteWorker(worker);
          }}>
          Удалить аккаунт
        </Button>
      </Box>
    </Box>
  );
}

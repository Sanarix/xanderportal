import { Box, Button, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useAppSelector } from '@/app/hooks';
import { useChangePasswordMutation } from '@/features/users/usersSlice';

export function WorkerSettings() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const userId = useAppSelector((state) => state.auth.userId);
  const [changePassword, { status, error, isError }] = useChangePasswordMutation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    //Валидация
    const newErrors: { [key: string]: string } = {};

    if (!oldPassword) newErrors.oldPassword = 'Введите старый пароль';
    if (!newPassword) newErrors.newPassword = 'Введите новый пароль';
    if (newPassword !== confirmPassword) newErrors.confirmPassword = 'Пароли не совпадают';
    if (newPassword.length < 5) newErrors.incorrectPassword = 'Пароль должен быть не менее 5 символов';
    if (Number(status) > 400) {
      newErrors.invalidPassword = 'Не верный пароль';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      changePassword({ oldPassword, newPassword, userId });
      // Отправить данные на сервер
      // Очистить форму и выдать уведомление об успешной смене пароля
    }
  };

  interface ErrorData {
    message: string;
  }

  interface ErrorResponse {
    data: ErrorData;
  }

  useEffect(() => {
    if (error && typeof error === 'object') {
      const err = error as ErrorResponse;
      if (err.data && typeof err.data.message === 'string') {
        setErrors((prev) => ({
          ...prev,
          invalidPassword: err.data.message,
        }));
      }
    }
  }, [isError]);

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        maxWidth: 400,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        padding: 2,
        border: '1px solid #ccc',
        borderRadius: 2,
      }}>
      <Typography variant="h6" gutterBottom contentEditable={false}>
        Сменить пароль
      </Typography>
      <TextField
        label="Старый пароль"
        type="password"
        value={oldPassword}
        onChange={(e) => setOldPassword(e.target.value)}
        error={Boolean(errors.oldPassword) || Boolean(errors.invalidPassword)}
        helperText={errors.oldPassword || errors.invalidPassword}
        required
      />
      <TextField
        label="Новый пароль"
        type="password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        error={Boolean(errors.newPassword) || Boolean(errors.incorrectPassword)}
        helperText={errors.newPassword || errors.incorrectPassword}
        required
      />
      <TextField
        label="Повторите новый пароль"
        type="password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        error={Boolean(errors.confirmPassword)}
        helperText={errors.confirmPassword}
        required
      />
      <Button type="submit" variant="contained" color="primary">
        Сохранить
      </Button>
    </Box>
  );
}

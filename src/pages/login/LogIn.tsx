import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Alert, IconButton, InputAdornment } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useAppDispatch } from '../../app/hooks';
import { useLoginMutation, userIsAdmin, userLogged } from '../../features/auth/authSlice';
import { getApiErrorMessage } from '@/utils/apiError';

const Card = styled(MuiCard)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignSelf: 'center',
  width: '100%',
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: 'auto',
  [theme.breakpoints.up('sm')]: {
    maxWidth: '450px',
  },
  boxShadow: 'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
  ...theme.applyStyles('dark', {
    boxShadow: 'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
  }),
}));

const LogInContainer = styled(Stack)(({ theme }) => ({
  height: 'calc((1 - var(--template-frame-height, 0)) * 100dvh)',
  minHeight: '100%',
  padding: theme.spacing(2),
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(4),
  },
  '&::before': {
    content: '""',
    display: 'block',
    position: 'absolute',
    zIndex: -1,
    inset: 0,
    backgroundImage: 'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
    backgroundRepeat: 'no-repeat',
    ...theme.applyStyles('dark', {
      backgroundImage: 'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
    }),
  },
}));

export function LogIn() {
  const dispatch = useAppDispatch();
  const [loginError, setLoginError] = useState(false);
  const [loginErrorMessage, setLoginErrorMessage] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [passwordErrorMessage, setPasswordErrorMessage] = useState('');
  const [authError, setAuthError] = useState(false);
  const [authErrorMessage, setAuthErrorMessage] = useState('');
  const [login, { isLoading }] = useLoginMutation();
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const validateInputs = () => {
    let isValid = true;

    if (userName.trim().length < 1) {
      setLoginError(true);
      setLoginErrorMessage('Имя пользователя не может быть меньше 1 символа');
      isValid = false;
    } else {
      setLoginError(false);
      setLoginErrorMessage('');
    }

    if (password.length < 5) {
      setPasswordError(true);
      setPasswordErrorMessage('Пароль не может быть меньше 5 символов.');
      isValid = false;
    } else {
      setPasswordError(false);
      setPasswordErrorMessage('');
    }

    return isValid;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateInputs()) {
      return;
    }

    try {
      const result = await login({ userName, password }).unwrap();

      if (!result.isAuth || !result.user) {
        setAuthError(true);
        setAuthErrorMessage(result.errorMessage || 'Неверное имя или пароль');
        return;
      }

      dispatch(userLogged({ userId: result.user.id, userName: result.user.userName }));
      dispatch(userIsAdmin(Boolean(result.user.isAdmin)));
      localStorage.removeItem('currentUser');
      navigate('/');
    } catch (error) {
      setAuthError(true);
      setAuthErrorMessage(getApiErrorMessage(error, 'Не удалось войти. Проверьте соединение и попробуйте ещё раз.'));
    }
  };

  return (
    <>
      <CssBaseline enableColorScheme />
      <LogInContainer direction="column" justifyContent="space-between">
        <Card variant="outlined">
          <Typography
            component="h1"
            variant="h4"
            sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)', textAlign: 'center' }}>
            Вход в систему
          </Typography>
          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              gap: 2,
            }}>
            <FormControl>
              <FormLabel htmlFor="login">Логин</FormLabel>
              <TextField
                error={loginError}
                helperText={loginErrorMessage}
                id="login"
                type="login"
                name="login"
                data-testid="login"
                placeholder="Имя пользователя"
                autoComplete="login"
                autoFocus
                required
                fullWidth
                variant="outlined"
                color={loginError ? 'error' : 'primary'}
                value={userName}
                onChange={(e) => setUserName(e.currentTarget.value)}
                onFocus={() => {
                  setAuthError(false);
                  setAuthErrorMessage('');
                }}
              />
            </FormControl>
            <FormControl>
              <FormLabel htmlFor="password">Пароль</FormLabel>
              <TextField
                error={passwordError}
                helperText={passwordErrorMessage}
                name="password"
                data-testid="password"
                placeholder="••••••"
                type={showPassword ? 'text' : 'password'}
                id="password"
                autoComplete="current-password"
                required
                fullWidth
                variant="outlined"
                color={passwordError ? 'error' : 'primary'}
                value={password}
                onChange={(e) => setPassword(e.currentTarget.value)}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          type="button"
                          aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                          onClick={() => setShowPassword((prev) => !prev)}
                          onMouseDown={(event) => event.preventDefault()}
                          edge="end">
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
                onFocus={() => {
                  setAuthError(false);
                  setAuthErrorMessage('');
                }}
              />
            </FormControl>
            <Button type="submit" fullWidth variant="contained" disabled={isLoading}>
              Войти
            </Button>
          </Box>
          {authError && <Alert severity="error">{authErrorMessage}</Alert>}
        </Card>
      </LogInContainer>
    </>
  );
}

import LogoutIcon from '@mui/icons-material/Logout';
import { Typography, Grid2 } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import React from 'react';
import { userLoggedOut } from '../../features/auth/authSlice';
import { useAppDispatch } from '../../app/hooks';
import { SERVER_URL } from '@/constants';
import { UserInfoProps } from './UserInfo.types';

const UserInfo = React.memo(({ userName }: UserInfoProps) => {
  const dispatch = useAppDispatch();
  function disconnect() {
    void fetch(`${SERVER_URL}/logout`, { method: 'POST', credentials: 'include' }).catch(() => undefined);
    dispatch(userLoggedOut());
    localStorage.removeItem('currentUser');
  }
  return (
    <Grid2
      sx={{
        display: 'inline-flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        bgcolor: 'background.paper',
        color: 'text.secondary',
        '& svg': {
          m: 1,
        },
      }}>
      <PersonIcon />
      <Typography className="user-info__username">{userName}</Typography>
      <LogoutIcon sx={{ cursor: 'pointer' }} onClick={disconnect} />
    </Grid2>
  );
});

UserInfo.displayName = 'UserInfo';

export { UserInfo };

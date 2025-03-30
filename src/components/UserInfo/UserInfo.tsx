import LogoutIcon from '@mui/icons-material/Logout';
import { Divider, Typography, Grid2 } from '@mui/material';
import { UserInfoProps } from './UserInfo.types';

export function UserInfo({ userName, setIsAuth, setIsAdmin }: UserInfoProps) {
  function disconnect() {
    setIsAuth(false);
    setIsAdmin(false);
    localStorage.removeItem('currentUser');
  }
  return (
    <Grid2
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        bgcolor: 'background.paper',
        color: 'text.secondary',
        '& svg': {
          m: 1,
        },
      }}
      spacing={4}>
      <Typography className="user-info__username">{userName}</Typography>
      <LogoutIcon onClick={disconnect} />
    </Grid2>
  );
}

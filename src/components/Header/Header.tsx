import { Divider, Grid2 } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import { DebtInfo } from '../DebtInfo/DebtInfo';
import { UserInfo } from '../UserInfo/UserInfo';
import { HeaderProps } from './Header.types';
import { Menu } from './Menu';

export function Header({ isUser, user, setIsAuth, isAdmin, setIsAdmin }: HeaderProps) {
  return isUser ? (
    <AppBar position="sticky" sx={{ mb: '2em' }}>
      <header>
        <Grid2 container direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', height: '5em' }}>
          <Grid2 size={2}>
            <Menu isAdmin={isAdmin} />
          </Grid2>
          <Grid2>{isAdmin ? <DebtInfo /> : <></>}</Grid2>
          <Grid2 size={2}>
            <UserInfo userName={user.userName} setIsAuth={setIsAuth} setIsAdmin={setIsAdmin} />
          </Grid2>
        </Grid2>
      </header>
      <Divider />
    </AppBar>
  ) : (
    <></>
  );
}

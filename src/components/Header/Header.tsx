import { Box, Grid2 } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import { SubHeader } from '../../components/SubHeader';
import { DebtInfo } from '../DebtInfo/DebtInfo';
import { UserInfo } from '../UserInfo/UserInfo';
import { HeaderProps } from './Header.types';

export function Header({ isUser, user, setIsAuth, isAdmin, setIsAdmin }: HeaderProps) {
  return isUser ? (
    <AppBar position="sticky">
      <header>
        <Grid2 container direction="row" sx={{ justifyContent: 'space-around', alignItems: 'center' }}>
          <Box>
            <UserInfo userName={user.userName} setIsAuth={setIsAuth} setIsAdmin={setIsAdmin} />
          </Box>
          <Box>{isAdmin ? <DebtInfo /> : <></>}</Box>
        </Grid2>
      </header>
      <SubHeader isUser={isUser} isAdmin={isAdmin} />
    </AppBar>
  ) : (
    <></>
  );
}

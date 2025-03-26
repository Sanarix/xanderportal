import { Box } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import { DebtInfo } from '../DebtInfo/DebtInfo';
import { UserInfo } from '../UserInfo/UserInfo';
import { HeaderProps } from './Header.types';

export function Header({ isUser, user, setIsAuth, isAdmin, setIsAdmin }: HeaderProps) {
  return isUser ? (
    <Box sx={{ flexGrow: 1, direction: 'row' }}>
      <AppBar position="sticky">
        <header className="header">
          <Box>
            <UserInfo userName={user.userName} setIsAuth={setIsAuth} setIsAdmin={setIsAdmin} />
          </Box>
          <Box>{isAdmin ? <DebtInfo /> : <></>}</Box>
        </header>
      </AppBar>
    </Box>
  ) : (
    <></>
  );
}

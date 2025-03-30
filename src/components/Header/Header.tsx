import { Divider, Grid2, useMediaQuery } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import { useState } from 'react';
import { SubHeader } from '../../components/SubHeader';
import { DebtInfo } from '../DebtInfo/DebtInfo';
import { UserInfo } from '../UserInfo/UserInfo';
import { HeaderProps } from './Header.types';
import { Menu } from './Menu';

export function Header({ isUser, user, setIsAuth, isAdmin, setIsAdmin }: HeaderProps) {
  const mobileType = useMediaQuery('(max-width: 1024px)');
  const [isMenuOpen, setMobileMenu] = useState(false);
  function handleMenuOpen() {
    setMobileMenu(true);
  }
  function hendleMenuClose() {
    setMobileMenu(true);
  }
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
      {/* {!mobileType && <SubHeader isUser={isUser} isAdmin={isAdmin} />} */}
    </AppBar>
  ) : (
    <></>
  );
}

import { Divider, Grid2, styled } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import React from 'react';
import { useAppSelector } from '../../app/hooks';
import { DebtInfo } from '../DebtInfo/DebtInfo';
import { UserInfo } from '../UserInfo/UserInfo';
import { HeaderProps } from './Header.types';
import { Menu } from './Menu';

const HeaderColumn = styled(Grid2)({
  justifyContent: 'center',
});

const Header = React.memo(({ isUser, user }: HeaderProps) => {
  const isAdmin = useAppSelector((state) => state.auth.isAdmin);
  return isUser ? (
    <AppBar position="sticky" sx={{ mb: '2em' }}>
      <header>
        <Grid2
          container
          direction="row"
          sx={{ justifyContent: 'space-around', alignItems: 'center', height: '5em' }}
          spacing={1}>
          <HeaderColumn container size={{ xs: 2, sm: 3, md: 3 }}>
            <Menu isAdmin={isAdmin} />
          </HeaderColumn>
          <HeaderColumn size={{ xs: 4, sm: 6, md: 6 }} container>
            {isAdmin ? <DebtInfo /> : <></>}
          </HeaderColumn>
          <HeaderColumn container size={{ xs: 6, sm: 3, md: 3 }}>
            <UserInfo userName={user.userName} />
          </HeaderColumn>
        </Grid2>
      </header>
      <Divider />
    </AppBar>
  ) : (
    <></>
  );
});
Header.displayName = 'Header';
export { Header };

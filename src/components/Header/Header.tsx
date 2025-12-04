import { Divider, Grid2, styled } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import React from 'react';
import { useAppSelector } from '../../app/hooks';
import { DebtInfo } from '../DebtInfo/DebtInfo';
import { UserInfo } from '../UserInfo/UserInfo';
import { HeaderProps } from './Header.types';
import { Menu } from './Menu';

const Header = React.memo(({ isUser, user }: HeaderProps) => {
  const isAdmin = useAppSelector((state) => state.auth.isAdmin);
  const LeftColumn = styled(Grid2)({
    justifyContent: 'center',
  });
  const CenterColumn = styled(Grid2)({
    justifyContent: 'center',
  });
  const RightColumn = styled(Grid2)({
    justifyContent: 'center',
  });
  return isUser ? (
    <AppBar position="sticky" sx={{ mb: '2em' }}>
      <header>
        <Grid2
          container
          direction="row"
          sx={{ justifyContent: 'space-around', alignItems: 'center', height: '5em' }}
          spacing={1}>
          <LeftColumn container size={{ xs: 2, sm: 3, md: 3 }}>
            <Menu isAdmin={isAdmin} />
          </LeftColumn>
          <CenterColumn size={{ xs: 4, sm: 6, md: 6 }} container>
            {isAdmin ? <DebtInfo /> : <></>}
          </CenterColumn>
          <RightColumn container size={{ xs: 6, sm: 3, md: 3 }}>
            <UserInfo userName={user.userName} />
          </RightColumn>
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

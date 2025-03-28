import { Container, Button, Stack, styled } from '@mui/material';
import { NavLink } from 'react-router-dom';
export function AdminNavButtons() {
  const NavButton = styled(Button)({
    color: 'white',
    backgroundColor: 'white',
  });
  return (
    <>
      <nav className="admin-nav">
        <Container>
          <Stack direction="row" sx={{ justifyContent: 'space-around', alignItems: 'center' }}>
            <NavButton variant="contained">
              <NavLink to={'/'}>Главная</NavLink>
            </NavButton>
            <NavButton>
              <NavLink to={'/work'}>Работа</NavLink>
            </NavButton>
            <NavButton>
              <NavLink to={'./report'}>Отчёт</NavLink>
            </NavButton>
            <NavButton>
              <NavLink to={'./payments'}>Выплаты</NavLink>
            </NavButton>
            <NavButton>
              <NavLink to={'./notifications'}>Уведомления</NavLink>
            </NavButton>
            <NavButton>
              <NavLink to={'./settings'}>Настройки</NavLink>
            </NavButton>
          </Stack>
        </Container>
      </nav>
    </>
  );
}

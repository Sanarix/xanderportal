import { Container, Button, Stack, styled } from '@mui/material';
import { Link } from 'react-router-dom';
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
              <Link className={'nav-button nav-link'} to={'/'}>
                Главная
              </Link>
            </NavButton>
            <NavButton>
              <Link className={'nav-button nav-link'} to={'/work'}>
                Работа
              </Link>
            </NavButton>
            <NavButton>
              <Link className={'nav-button nav-link'} to={'./report'}>
                Отчёт
              </Link>
            </NavButton>
            <NavButton>
              <Link className={'nav-button nav-link'} to={'./payments'}>
                Выплаты
              </Link>
            </NavButton>
            <NavButton>
              <Link className={'nav-button nav-link'} to={'./notifications'}>
                Уведомления
              </Link>
            </NavButton>
            <NavButton>
              <Link className={'nav-button nav-link'} to={'./settings'}>
                Настройки
              </Link>
            </NavButton>
          </Stack>
        </Container>
      </nav>
    </>
  );
}

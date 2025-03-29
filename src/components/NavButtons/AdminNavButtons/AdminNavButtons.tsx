import { Container, Stack } from '@mui/material';
import { NavButton } from '../NavButton';
export function AdminNavButtons() {
  return (
    <>
      <nav className="admin-nav">
        <Container>
          <Stack direction="row" sx={{ justifyContent: 'space-around', alignItems: 'center' }}>
            <NavButton to={'/'}>Главная</NavButton>
            <NavButton to={'/work'}>Работа</NavButton>
            <NavButton to={'./report'}>Отчёт</NavButton>
            <NavButton to={'./payments'}>Выплаты</NavButton>
            <NavButton to={'./notifications'}>Уведомления</NavButton>
            <NavButton to={'./settings'}>Настройки</NavButton>
          </Stack>
        </Container>
      </nav>
    </>
  );
}

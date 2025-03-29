import { Container } from '@mui/material';
import { Outlet } from 'react-router-dom';
export function Main() {
  return (
    <Container>
      {/* AdminHomePage or WorkerHomePage in Outlet */}
      <Outlet />
    </Container>
  );
}

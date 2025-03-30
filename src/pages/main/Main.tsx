import { Box, Container } from '@mui/material';
import { Outlet } from 'react-router-dom';
export function Main() {
  return (
    <Container>
      <Box sx={{ justifyContent: 'center', maxWidth: '1920px' }}>
        {/* AdminHomePage or WorkerHomePage in Outlet */}
        <Outlet />
      </Box>
    </Container>
  );
}

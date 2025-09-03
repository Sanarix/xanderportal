import CircularProgress from '@mui/material/CircularProgress/CircularProgress';
import { Box } from '@mui/material';
export function Loader() {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
      <CircularProgress />
    </Box>
  );
}

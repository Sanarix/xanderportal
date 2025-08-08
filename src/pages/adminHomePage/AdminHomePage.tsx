import {
  Box,
  Paper,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  Typography,
} from '@mui/material';
import { useGetTodayPlannerQuery } from '../../features/products/productsSlice';
import { IPlannerItem } from './AdminHomePage.types';
import './AdminHomePage.css';
export function AdminHomePage() {
  const { data: planner = [] } = useGetTodayPlannerQuery(null);
  const handleChange = () => {
    return false;
  };
  return (
    <Box>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={0} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="Сегодня" />
          <Tab label="Вчера" />
          <Tab label="Неделя" />
          <Tab label="Месяц" />
        </Tabs>
      </Box>
      {planner.length === 0 && (
        <Typography variant="h3" className="admin-home_header">
          Сегодня нет выполненых работ
        </Typography>
      )}
      {planner.length >= 1 && (
        <>
          <Typography variant="h3" align="center" className="home_header" gutterBottom>
            Сделано сегодня
          </Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell align="center">Наименование</TableCell>
                  <TableCell align="center">Кол-во</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {planner.map((line: IPlannerItem) => {
                  return (
                    <TableRow key={line.id}>
                      <TableCell align="center">{line.product_name}</TableCell>
                      <TableCell align="center">{line.count} шт.</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}
    </Box>
  );
}

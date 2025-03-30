import { useEffect, useState } from 'react';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { SERVER_URL } from '../../constants';
import { IPlannerItem } from './AdminHomePage.types';
import './AdminHomePage.css';
export function AdminHomePage() {
  const [planner, setPlanner] = useState([]);

  useEffect(() => {
    fetch(`${SERVER_URL}/getTodayPlanner`)
      .then((data) => data.json())
      .then((data) => {
        setPlanner(data);
      })
      .catch(() => {
        prompt('Не удалось выполнить запрос');
      });
  }, []);

  return (
    <Box>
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

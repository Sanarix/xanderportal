import { Typography, TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';
import { IPlannerItem } from 'pages/adminHomePage/AdminHomePage.types';

interface AdminsWorkListProps {
  header: string;
  planner: [];
}

export default function AdminsWorkList({ header, planner }: AdminsWorkListProps) {
  return (
    <>
      <Typography variant="h3" align="center" className="home_header" gutterBottom>
        {header}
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
  );
}

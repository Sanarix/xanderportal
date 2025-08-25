import { Typography, TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';
import { IPlannerItem } from 'pages/adminHomePage/AdminHomePage.types';
import { IProduct } from 'types/item';

interface AdminsWorkListProps {
  header: string;
  planner: IProduct[];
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
            {planner.map((product: IPlannerItem) => {
              return (
                <TableRow key={product.id}>
                  <TableCell align="center">{product.product_name}</TableCell>
                  <TableCell align="center">{product.count} шт.</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}

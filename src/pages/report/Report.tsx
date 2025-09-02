import {
  Card,
  CardContent,
  Container,
  Typography,
  Grid2,
  TableContainer,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  Table,
} from '@mui/material';
import {
  useGetAllProductionQuery,
  useGetMonthlyProductionQuery,
  useGetAllPaymentsQuery,
  useGetAllRevenueQuery,
  useGetAllProductionByModelQuery,
} from '@/features/report/reportSlice';
import { IProduct } from 'types/item';
export function Report() {
  const { data: allProducts } = useGetAllProductionQuery({ stat: 'production', period: 'all' });
  const { data: monthlyProducts } = useGetMonthlyProductionQuery({ stat: 'production', period: 'month' });
  const { data: allPayments } = useGetAllPaymentsQuery({ stat: 'payments' });
  const { data: allRevenue } = useGetAllRevenueQuery({ stat: 'revenue' });
  const { data: allProductsByModel } = useGetAllProductionByModelQuery({ stat: 'productionByModel' });
  return (
    <Container sx={{ display: 'flex', justifyContent: 'center', pb: 2 }}>
      <Grid2 container spacing={2} padding={2}>
        <Grid2 size={{ xs: 12, sm: 5 }} display="flex" flexDirection="column" gap={2}>
          <Card>
            <CardContent>
              <Typography gutterBottom variant="h6" align="center">
                Количество произведённых изделий
              </Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1.5 }} align="center">
                За месяц
              </Typography>
              <Typography variant="body2" align="center" fontSize={22} fontWeight={'bold'}>
                {monthlyProducts && <>{monthlyProducts['month_count']} шт.</>}
              </Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1.5 }} align="center">
                За весь период
              </Typography>
              <Typography variant="body2" align="center" fontSize={22} fontWeight={'bold'}>
                {allProducts && <>{allProducts['total_count']} шт.</>}
              </Typography>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <Typography gutterBottom variant="h6" align="center">
                Расходы на оплату труда
              </Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1.5 }} align="center">
                За весь период
              </Typography>
              <Typography variant="body2" align="center" fontSize={22} fontWeight={'bold'}>
                {allPayments && <>{allPayments['total_salary']} руб.</>}
              </Typography>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <Typography gutterBottom variant="h6" align="center">
                Чистая прибыль
              </Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1.5 }} align="center">
                За весь период
              </Typography>
              <Typography variant="body2" align="center" fontSize={22} fontWeight={'bold'}>
                {allRevenue && <>{allRevenue['total_revenue']} руб.</>}
              </Typography>
            </CardContent>
          </Card>
        </Grid2>
        <Grid2 size={{ xs: 12, md: 7 }}>
          <Card>
            <CardContent>
              <Typography gutterBottom variant="h6" align="center">
                Количество произведённых изделий по моделям
              </Typography>
              <TableContainer>
                <Table sx={{ width: '100%' }}>
                  <TableHead>
                    <TableRow>
                      <TableCell align="center">Модель</TableCell>
                      <TableCell align="center">Кол-во шт.</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {allProductsByModel &&
                      allProductsByModel.map((product: IProduct) => {
                        return (
                          <TableRow key={product.id}>
                            <TableCell align="center">{product.product_name}</TableCell>
                            <TableCell align="center">{product.count}</TableCell>
                          </TableRow>
                        );
                      })}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid2>
      </Grid2>
    </Container>
  );
}

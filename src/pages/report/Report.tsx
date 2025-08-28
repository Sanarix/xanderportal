import { Card, CardContent, Container, Grid2, Typography } from '@mui/material';

export function Report() {
  return (
    <Container sx={{ display: 'flex', justifyContent: 'center', pb: 2 }}>
      <Grid2 container spacing={2} justifyContent={'center'}>
        <Grid2 size={{ xs: 8, md: 4 }}>
          <Card>
            <CardContent>
              <Typography gutterBottom variant="h4" align="center">
                Продукции собрано
              </Typography>
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }} align="center">
                За последний месяц
              </Typography>
              <Typography gutterBottom variant="h5" component="div" align="center">
                785 шт.
              </Typography>
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }} align="center">
                За всё время
              </Typography>
              <Typography variant="h5" component="div" align="center">
                2875 шт.
              </Typography>
            </CardContent>
          </Card>
        </Grid2>
        <Grid2 size={{ xs: 8, md: 4 }}>
          <Card>
            <CardContent>
              <Typography gutterBottom variant="h4" align="center">
                На сотрудников потрачено
              </Typography>
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }} align="center">
                За последний месяц
              </Typography>
              <Typography gutterBottom variant="h5" component="div" align="center">
                67875 руб.
              </Typography>
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }} align="center">
                За всё время
              </Typography>
              <Typography variant="h5" component="div" align="center">
                420993 руб.
              </Typography>
            </CardContent>
          </Card>
        </Grid2>
        <Grid2 size={{ xs: 8, md: 4 }}>
          <Card>
            <CardContent>
              <Typography gutterBottom variant="h4" align="center">
                Выручки получено
              </Typography>
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }} align="center">
                Статистика по этому пункту не производится
              </Typography>
            </CardContent>
          </Card>
        </Grid2>
      </Grid2>
    </Container>
  );
}

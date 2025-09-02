import { Card, CardContent, Container, Typography, Grid2 } from '@mui/material';
export function Report() {
  return (
    <Container sx={{ display: 'flex', justifyContent: 'center', pb: 2 }}>
      <Grid2 container spacing={2} padding={2} style={{ height: '100vh' }}>
        <Grid2 size={{ xs: 12, sm: 4 }} display="flex" flexDirection="column" gap={2}>
          <Card>
            <CardContent>
              <Typography variant="h6">Карточка 1</Typography>
              <Typography variant="body2">Контент карточки 1</Typography>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <Typography variant="h6">Карточка 2</Typography>
              <Typography variant="body2">Контент карточки 2</Typography>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <Typography variant="h6">Карточка 3</Typography>
              <Typography variant="body2">Контент карточки 3</Typography>
            </CardContent>
          </Card>
        </Grid2>
        <Grid2 size={{ xs: 12, md: 8 }}>
          <Card style={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h5">Длинная карточка</Typography>
              <Typography variant="body2">
                Здесь можно разместить более подробную информацию или графики, которые занимают большую площадь.
              </Typography>
            </CardContent>
          </Card>
        </Grid2>
      </Grid2>
    </Container>
  );
}

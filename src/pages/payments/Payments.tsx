import {
  Box,
  Container,
  FormControl,
  FormControlLabel,
  FormGroup,
  Grid2,
  Input,
  InputLabel,
  Paper,
  Switch,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { getNumberValue } from '../../utils/mappers';

export function Payments() {
  const [sum, setSum] = useState(10000);

  function handleChangeSum(event: React.ChangeEvent<HTMLInputElement>) {
    setSum(getNumberValue(event.target.value));
  }

  function handleSubmit() {
    console.log('Деньги отправлены');
  }

  return (
    <Container>
      <Box>
        <Paper>
          <Typography variant="h3" align="center">
            Страница оплаты
          </Typography>
          <Box display={'flex'} sx={{ justifyContent: 'center', alignItems: 'center' }}>
            <form onSubmit={handleSubmit}>
              <Grid2 container>
                <Grid2 size={8}>
                  <FormGroup>
                    <FormControl>
                      <InputLabel htmlFor="sum">Сумма</InputLabel>
                      <Input id="sum" value={sum} onChange={handleChangeSum}></Input>
                    </FormControl>
                  </FormGroup>
                </Grid2>
                <Grid2 size={4}>
                  <FormGroup>
                    <FormControlLabel control={<Switch defaultChecked />} label="Распределить" />
                  </FormGroup>
                </Grid2>
              </Grid2>
              <Grid2>
                <FormGroup>
                  <FormControl>{/*Подгружать список работников*/}</FormControl>
                </FormGroup>
              </Grid2>
            </form>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}

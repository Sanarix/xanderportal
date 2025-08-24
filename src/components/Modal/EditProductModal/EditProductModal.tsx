import { Box, Button, TextField, Typography } from '@mui/material';
import { IProduct } from '@/types';

interface EditProductModalProps {
  product: IProduct;
  onClose: () => void;
}

export function EditProductModal({ product, onClose }: EditProductModalProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-around',
        alignContent: 'center',
        height: '100%',
      }}>
      <Typography align="center" variant="h5">
        Редактировать продукт
      </Typography>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-around',
          alignContent: 'center',
          height: '80%',
        }}>
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <TextField label={'Имя продукта'} value={product.product_name}></TextField>
          <TextField label={'Цена за штуку'} value={product.price}></TextField>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-around' }}>
          <Button variant="contained" color="success" sx={{ width: '40%' }}>
            Редактировать
          </Button>
          <Button variant="contained" color="primary" onClick={onClose} sx={{ width: '40%' }}>
            Отменить
          </Button>
        </Box>
        <Button variant="contained" color="error">
          Удалить
        </Button>
      </Box>
    </Box>
  );
}

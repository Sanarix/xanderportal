import { Box, Button, FormControl, Paper, TextField, Typography } from '@mui/material';
import { IProduct } from 'types/item';

interface EditProductModalProps {
  product: IProduct;
  onClose: () => void;
}

export function EditProductModal({ product, onClose }: EditProductModalProps) {
  return (
    <>
      <Typography align="center" variant="h5">
        Редактировать продукт
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Box>
          <TextField label={'Имя продукта'} value={product.product_name}></TextField>
          <TextField label={'Цена за штуку'} value={product.price}></TextField>
        </Box>
        <Box>
          <Button variant="contained" color="success">
            Редактировать
          </Button>
          <Button variant="contained" color="error" onClick={onClose}>
            Отменить
          </Button>
        </Box>
      </Box>
    </>
  );
}

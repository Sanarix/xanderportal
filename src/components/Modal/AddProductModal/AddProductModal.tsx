import { Box, Typography, TextField, Button } from '@mui/material';
import { useState } from 'react';
import { useAddProductMutation } from '@/features/products/productsSlice';

interface IAddProductModal {
  onClose: () => void;
}

export function AddProductModal({ onClose }: IAddProductModal) {
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState<string>('');
  const [addProduct] = useAddProductMutation();

  const handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProductName(e.target.value);
  };

  const handleChangePrice = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProductPrice(e.target.value);
  };

  const handleAddProduct = async () => {
    if (!productName || !productPrice) {
      return;
    }
    const product = {
      productName,
      productPrice,
    };
    await addProduct(product).then(() => {
      onClose();
    });
  };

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
        Добавить продукт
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
          <TextField
            label={'Название продукта'}
            value={productName}
            onChange={handleChangeName}
            autoComplete="off"></TextField>
          <TextField
            sx={{
              '& input[type=number]': {
                MozAppearance: 'textfield', // Firefox
                WebkitAppearance: 'none', // Chrome, Safari, Edge
                appearance: 'none',
                '&::-webkit-inner-spin-button, &::-webkit-outer-spin-button': {
                  display: 'none',
                },
              },
            }}
            autoComplete="off"
            label={'Цена за штуку'}
            value={productPrice}
            onChange={handleChangePrice}
            type="number"></TextField>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-around' }}>
          <Button variant="contained" color="success" sx={{ width: '40%' }} onClick={handleAddProduct}>
            Добавить
          </Button>
          <Button variant="contained" color="primary" onClick={onClose} sx={{ width: '40%' }}>
            Отменить
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

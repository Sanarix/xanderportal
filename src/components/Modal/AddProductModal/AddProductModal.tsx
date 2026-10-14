import { Alert, Box, Typography, TextField, Button, Stack, Divider } from '@mui/material';
import { useState } from 'react';
import { useAddProductMutation } from '@/features/products/productsSlice';
import { getApiErrorMessage } from '@/utils/apiError';

interface IAddProductModal {
  onClose: () => void;
}

export function AddProductModal({ onClose }: IAddProductModal) {
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [addProduct] = useAddProductMutation();
  const [productError, setProductError] = useState(false);
  const [productErrorMessage, setProductErrorMessage] = useState('');
  const [submitError, setSubmitError] = useState('');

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

    if (productName.length < 2) {
      setProductError(true);
      setProductErrorMessage('Название продукта не может быть меньше 2 символов');
      return;
    } else {
      setProductError(false);
      setProductErrorMessage('');
    }

    const product = {
      productName,
      productPrice,
    };
    try {
      await addProduct(product).unwrap();
      onClose();
    } catch (error) {
      setSubmitError(getApiErrorMessage(error));
    }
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
      <Typography align="center" variant="h5" mb={'1em'}>
        Создание продукта
      </Typography>
      <Box>
        <Stack spacing={2} sx={{ mb: 2 }}>
          <TextField
            label={'Название продукта'}
            error={productError}
            helperText={productErrorMessage}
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
        </Stack>
        {submitError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {submitError}
          </Alert>
        )}
        <Stack spacing={2} direction="column">
          <Button variant="contained" color="primary" onClick={handleAddProduct}>
            Создать продукт
          </Button>
          <Divider />
          <Button variant="outlined" color="error" onClick={onClose}>
            Отменить
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}

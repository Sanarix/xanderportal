import { Alert, Box, Button, Divider, Stack, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { IProduct } from '@/types';
import { useEditProductMutation, useDeleteProductMutation } from '@/features/products/productsSlice';
import { getApiErrorMessage } from '@/utils/apiError';

interface EditProductModalProps {
  product: IProduct;
  onClose: () => void;
}

export function EditProductModal({ product, onClose }: EditProductModalProps) {
  const [productName, setProductName] = useState(product.product_name);
  const [productPrice, setProductPrice] = useState(String(product.price));
  const [changedFields, setChangedFields] = useState<{ productName: boolean; price: boolean }>({
    productName: false,
    price: false,
  });
  const [productError, setProductError] = useState(false);
  const [productErrorMessage, setProductErrorMessage] = useState('');
  const [submitError, setSubmitError] = useState('');

  const handleChangeProductName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProductName(e.target.value);
    setChangedFields((prev) => ({ ...prev, productName: true }));
  };

  const handleChangeProductPrice = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProductPrice(e.target.value);
    setChangedFields((prev) => ({ ...prev, price: true }));
  };
  const [editProduct] = useEditProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  const handleEditProduct = async () => {
    interface IEditedProduct {
      productId: number;
      productName: undefined | string;
      productPrice: undefined | number;
    }
    const editedProduct: IEditedProduct = {
      productId: product.product_id,
      productName: product.product_name,
      productPrice: undefined,
    };

    if (changedFields.productName) {
      if (productName.length < 2) {
        setProductError(true);
        setProductErrorMessage('Название продукта не может быть меньше двух символов');
        return;
      } else {
        setProductError(false);
        setProductErrorMessage('');
      }
      editedProduct.productName = productName;
    }

    if (changedFields.price) {
      editedProduct.productPrice = Number(productPrice);
    }

    if (!changedFields.productName && !changedFields.price) {
      onClose();
      return;
    }

    try {
      await editProduct(editedProduct).unwrap();
      onClose();
    } catch (error) {
      setSubmitError(getApiErrorMessage(error));
    }
  };

  const handleDeleteProduct = async (productId: number) => {
    try {
      await deleteProduct(productId).unwrap();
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
        Редактировать продукт
      </Typography>
      <Box>
        <Stack spacing={2} sx={{ mb: 2 }}>
          <TextField
            label={'Имя продукта'}
            value={productName}
            onChange={handleChangeProductName}
            error={productError}
            helperText={productErrorMessage}></TextField>
          <TextField
            label={'Цена за единицу'}
            value={productPrice}
            onChange={handleChangeProductPrice}
            type="number"></TextField>
        </Stack>
        {submitError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {submitError}
          </Alert>
        )}
        <Stack spacing={2} direction="column">
          <Button variant="contained" color="primary" onClick={handleEditProduct}>
            Сохранить изменения
          </Button>
          <Divider />
          <Button
            variant="outlined"
            color="error"
            onClick={() => {
              handleDeleteProduct(product.product_id);
            }}>
            Удалить
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}

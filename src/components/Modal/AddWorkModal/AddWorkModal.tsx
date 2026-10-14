import { useState, useContext } from 'react';
import {
  Alert,
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
  Typography,
} from '@mui/material';
import Button from '@mui/material/Button';
import { AddWorkModalProps } from './AddWorkModal.types';
import { useAddCompletedWorkMutation } from '@/features/planner/plannerSlice';
import { getNumberValue } from '@/utils/mappers';
import { ModalContext } from '@/App';
import { IProduct } from '@/types';

import './AddWorkModal.css';
import { useGetProductsQuery } from '@/features/products/productsSlice';
import { getApiErrorMessage } from '@/utils/apiError';

export function AddWorkModal({ user }: AddWorkModalProps) {
  const [currentProduct, setCurrentProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [submitError, setSubmitError] = useState('');
  const { handleModalClose } = useContext(ModalContext);
  const [addCompletedWork] = useAddCompletedWorkMutation();
  const { data } = useGetProductsQuery(null);

  const handleProductChange = (event: SelectChangeEvent) => {
    setCurrentProduct(event.target.value as string);
  };

  const handleQuantityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuantity(event.target.value);
  };

  async function addWork(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const target = e.currentTarget;
    const selectedProduct: IProduct | undefined = data?.find((product: IProduct) => {
      return product.product_name === currentProduct;
    });

    const productInfo = {
      product_id: selectedProduct?.product_id,
      user_id: user.userId,
      product_name: selectedProduct?.product_name,
      product_price: selectedProduct?.price,
      count: getNumberValue(target.quantity.value),
    };

    try {
      await addCompletedWork(productInfo).unwrap();
      handleModalClose();
    } catch (error) {
      setSubmitError(getApiErrorMessage(error));
    }
  }

  return (
    <>
      <Typography align="center" variant="h5">
        Добавить выполненую работу
      </Typography>
      <Box className="addWorkModal-form-container" mt={'1em'}>
        <form className="addWorkModal-form" onSubmit={addWork}>
          <FormControl sx={{ mb: '1em' }}>
            <InputLabel id="demo-simple-select-filled-label">Тип</InputLabel>
            <Select value={currentProduct} onChange={handleProductChange} name="productName">
              {data &&
                data.map((i: IProduct) => {
                  return (
                    <MenuItem key={i.product_id} data-id={i.product_id} data-price={i.price} value={i.product_name}>
                      {i.product_name}
                    </MenuItem>
                  );
                })}
            </Select>
          </FormControl>
          <FormControl sx={{ mb: '2em' }}>
            <TextField
              autoComplete="off"
              required
              name="quantity"
              variant="outlined"
              placeholder="Количество"
              onChange={handleQuantityChange}
              value={quantity}></TextField>
          </FormControl>
          {/* <input name="quantity" type="number" placeholder="Количество" /> */}
          {submitError && <Alert severity="error">{submitError}</Alert>}
          <Button sx={{ height: '3em' }} variant="contained" type="submit">
            Добавить
          </Button>
        </form>
      </Box>
    </>
  );
}

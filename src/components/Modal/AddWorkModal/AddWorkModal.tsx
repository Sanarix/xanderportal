import { useState, useEffect, useContext } from 'react';
import {
  Box,
  FormControl,
  Grid2,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import Button from '@mui/material/Button';
import { getQuantity } from '../../../utils/mappers';
import { ModalContext } from '../../../App';
import { getProducts } from '../../../functions/getProducts';
import { SERVER_URL } from '../../../constants/server';
import { AddWorkModalProps } from './AddWorkModal.types';
import './AddWorkModal.css';

interface IProduct {
  product_id: number;
  product_name: string;
  price: number;
}

export function AddWorkModal({ user }: AddWorkModalProps) {
  const [products, setProducts] = useState([]);
  const [currentProduct, setCurrentProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const { handleModalClose } = useContext(ModalContext);

  const handleProductChange = (event: SelectChangeEvent) => {
    setCurrentProduct(event.target.value as string);
  };

  const handleQuantityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuantity(event.target.value);
  };

  useEffect(() => {
    getProducts()
      .then((data) => data.json())
      .then((products) => {
        setProducts(products);
      });
  }, []);
  //

  function addWork(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const target = e.currentTarget;
    const allProducts: IProduct[] | undefined = products;
    const selectedProduct: IProduct | undefined = allProducts.find((product: IProduct) => {
      return product.product_name === currentProduct;
    });

    const productInfo = {
      product_id: selectedProduct?.product_id,
      user_id: user.userId,
      product_name: selectedProduct?.product_name,
      product_price: selectedProduct?.price,
      count: getQuantity(target.quantity.value),
    };

    fetch(`${SERVER_URL}/addWork`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(productInfo),
    }).then(() => {
      handleModalClose();
    });
  }

  return (
    <>
      <Typography align="center" variant="h5">
        Добавить выполненую работу
      </Typography>
      <Box className="addWorkModal-form-container" mt={'1em'}>
        <form className="addWorkModal-form" onSubmit={addWork}>
          <FormControl>
            <InputLabel id="demo-simple-select-filled-label">Тип</InputLabel>
            <Select value={currentProduct} onChange={handleProductChange} name="productName">
              {products &&
                products.map((i: IProduct) => {
                  return (
                    <MenuItem key={i.product_id} data-id={i.product_id} data-price={i.price} value={i.product_name}>
                      {i.product_name}
                    </MenuItem>
                  );
                })}
            </Select>
          </FormControl>
          <FormControl>
            <TextField
              required
              name="quantity"
              variant="outlined"
              placeholder="Количество"
              onChange={handleQuantityChange}
              value={quantity}></TextField>
          </FormControl>
          {/* <input name="quantity" type="number" placeholder="Количество" /> */}
          <Button sx={{ height: '3em' }} variant="contained" type="submit">
            Добавить
          </Button>
        </form>
      </Box>
    </>
  );
}

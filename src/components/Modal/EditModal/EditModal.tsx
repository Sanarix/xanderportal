import {
  Typography,
  Box,
  FormControl,
  TextField,
  Button,
  Select,
  SelectChangeEvent,
  MenuItem,
  styled,
} from '@mui/material';
import { useContext, useEffect, useState } from 'react';
import { red } from '@mui/material/colors';
import { EditModalProps } from './EditModal.types';
import { getProductsNames } from '@/functions/getProducts';
import { getNumberValue } from '@/utils/mappers';
import { ModalContext } from '@/App';
import { useChangeProductMutation, useDeleteProductMutation } from '@/features/products/productsSlice';
import { IProduct } from '@/types';

export function EditModal({ item }: EditModalProps) {
  const [currentProductName, setCurrentProductName] = useState<string>('');
  const [count, setCount] = useState(item?.count);
  const [products, setProducts] = useState([]);
  const { handleModalClose } = useContext(ModalContext);
  const [changeProduct] = useChangeProductMutation();
  const [deleteProduct] = useDeleteProductMutation();
  const itemId = item?.id;

  const DeleteButton = styled(Button)({
    backgroundColor: red[500],
    color: '#000',
  });

  useEffect(() => {
    getProductsNames()
      .then((data) => data.json())
      .then((products) => {
        setProducts(products);
      });
  }, []);

  useEffect(() => {
    if (products.length > 0 && item?.product_name) {
      const productExists = products.some((p: IProduct) => p.product_name === item.product_name);
      if (productExists) {
        setCurrentProductName(item.product_name);
      } else {
        setCurrentProductName('');
      }
    }
  }, [products, item?.product_name]);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const body = {
      product_name: currentProductName,
      count: count,
    };
    changeProduct({ body, itemId }).then(() => {
      handleModalClose();
    });
  }

  function deleteItem() {
    deleteProduct(itemId).then(() => {
      handleModalClose();
    });
  }

  const handleProductChange = (event: SelectChangeEvent) => {
    setCurrentProductName(event.target.value as string);
  };
  function handleCountChange(event: React.ChangeEvent<HTMLInputElement>) {
    setCount(getNumberValue(event.target.value));
  }

  return (
    <>
      <Typography align="center" variant="h5">
        Редактировать элемент
      </Typography>
      <Box className="addWorkModal-form-container" mt={'1em'}>
        <form className="addWorkModal-form" onSubmit={handleSubmit}>
          <FormControl>
            <Select value={currentProductName} onChange={handleProductChange} name="productName">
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
              value={count}
              onChange={handleCountChange}></TextField>
          </FormControl>
          <Button sx={{ height: '3em' }} variant="contained" type="submit">
            Редактировать
          </Button>
          <DeleteButton onClick={deleteItem}>Удалить</DeleteButton>
        </form>
      </Box>
    </>
  );
}

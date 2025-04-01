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
import { SERVER_URL } from '../../../constants';
import { getProducts } from '../../../functions/getProducts';
import { getNumberValue } from '../../../utils/mappers';
import { ModalContext } from '../../../App';
import { IProduct } from '../../../types';
import { EditModalProps } from './EditModal.types';

export function EditModal({ item }: EditModalProps) {
  const [currentProduct, setCurrentProduct] = useState(item?.product_name || '');
  const [count, setCount] = useState(item?.count);
  const [products, setProducts] = useState([]);
  const { handleModalClose } = useContext(ModalContext);

  const DeleteButton = styled(Button)({
    backgroundColor: red[500],
    color: '#000',
  });

  useEffect(() => {
    getProducts()
      .then((data) => data.json())
      .then((products) => {
        setProducts(products);
      });
  }, []);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const patchedItem = {
      product_name: currentProduct,
      count: count,
    };

    fetch(`${SERVER_URL}/planner/${item?.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(patchedItem),
    }).then(() => {
      handleModalClose();
    });
    handleModalClose();
  }

  function deleteItem() {
    fetch(`${SERVER_URL}/planner/${item?.id}`, {
      method: 'DELETE',
    }).then(() => {
      handleModalClose();
    });
  }

  const handleProductChange = (event: SelectChangeEvent) => {
    setCurrentProduct(event.target.value as string);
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

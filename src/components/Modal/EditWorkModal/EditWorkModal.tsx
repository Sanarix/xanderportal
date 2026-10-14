import {
  Alert,
  Typography,
  Box,
  FormControl,
  TextField,
  Button,
  Select,
  SelectChangeEvent,
  MenuItem,
  Stack,
} from '@mui/material';
import { useContext, useEffect, useState } from 'react';
import { EditModalProps } from './EditWorkModal.types';
import { getNumberValue } from '@/utils/mappers';
import { ModalContext } from '@/App';
import { useGetProductsQuery } from '@/features/products/productsSlice';
import { IProduct } from '@/types';
import { useEditCompletedWorkMutation, useDeleteCompletedWorkMutation } from '@/features/planner/plannerSlice';
import { getApiErrorMessage } from '@/utils/apiError';

export function EditModal({ item }: EditModalProps) {
  const [currentProductName, setCurrentProductName] = useState<string>('');
  const [count, setCount] = useState(item?.count);
  const [submitError, setSubmitError] = useState('');
  const { handleModalClose } = useContext(ModalContext);
  const [editCompletedWork] = useEditCompletedWorkMutation();
  const [deleteCompletedWork] = useDeleteCompletedWorkMutation();
  const itemId = item?.id;
  const { data } = useGetProductsQuery(null);

  useEffect(() => {
    if (data && data.length > 0 && item?.product_name) {
      const productExists = data.some((p: IProduct) => p.product_name === item.product_name);
      if (productExists) {
        setCurrentProductName(item.product_name);
      } else {
        setCurrentProductName('');
      }
    }
  }, [data, item?.product_name]);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const body = {
      product_name: currentProductName,
      count: count,
    };
    editCompletedWork({ body, itemId })
      .unwrap()
      .then(() => {
        handleModalClose();
      })
      .catch((error: unknown) => {
        setSubmitError(getApiErrorMessage(error));
      });
  }

  function deleteItem() {
    deleteCompletedWork(itemId)
      .unwrap()
      .then(() => {
        handleModalClose();
      })
      .catch((error: unknown) => {
        setSubmitError(getApiErrorMessage(error));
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
      <Box mt="1em">
        <Stack component="form" spacing={2} onSubmit={handleSubmit}>
          <FormControl fullWidth>
            <Select value={currentProductName} onChange={handleProductChange} name="productName">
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
          <TextField
            required
            fullWidth
            name="quantity"
            variant="outlined"
            placeholder="Количество"
            value={count}
            onChange={handleCountChange}
          />
          {submitError && <Alert severity="error">{submitError}</Alert>}
          <Button sx={{ height: '3em' }} variant="contained" type="submit">
            Редактировать
          </Button>
          <Button sx={{ height: '3em' }} variant="contained" color="error" type="button" onClick={deleteItem}>
            Удалить
          </Button>
        </Stack>
      </Box>
    </>
  );
}

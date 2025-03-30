import { useState, useEffect, useContext } from 'react';
import Snackbar, { SnackbarCloseReason } from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import { Button } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { ModalContext } from '../../../App';
import { getProducts } from '../../../functions/getProducts';
import { SERVER_URL } from '../../../constants/server';
import { AddWorkModalProps } from './AddWorkModal.types';

interface IProduct {
  product_id: number;
  product_name: string;
  price: number;
}

export function AddWorkModal({ user }: AddWorkModalProps) {
  const [products, setProducts] = useState([]);
  const [openSnack, setOpenSnack] = useState(false);
  const { handleModalClose } = useContext(ModalContext);

  const handleClick = () => {
    setOpenSnack(true);
  };

  const handleClose = (event: React.SyntheticEvent | Event, reason?: SnackbarCloseReason) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpenSnack(false);
  };

  const action = (
    <>
      <Button color="secondary" size="small" onClick={handleClose}>
        UNDO
      </Button>
      <IconButton size="small" aria-label="close" color="inherit" onClick={handleClose}>
        <CloseIcon fontSize="small" />
      </IconButton>
    </>
  );

  // const [addictedProduct, setAddictedProduct] = useState({});
  useEffect(() => {
    getProducts()
      .then((data) => data.json())
      .then((products) => {
        setProducts(products);
      });
  }, []);

  function addWork(e: any) {
    e.preventDefault();
    handleClick();
    const target = e.target;
    const product_id = target.productName[target.productName.selectedIndex].getAttribute('data-id');
    const price = target.productName[target.productName.selectedIndex].getAttribute('data-price');
    const product = {
      product_id: product_id,
      user_id: user.userId,
      product_name: target.productName.value,
      product_price: price,
      count: +target.quantity.value,
    };

    fetch(`${SERVER_URL}/addWork`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(product),
    }).then(() => {
      handleModalClose();
    });
  }

  return (
    <>
      <h1>Добавить выполненую работу</h1>
      <form onSubmit={addWork}>
        <select title="select product type" name="productName">
          <option value="">Выберите нужный вариант</option>
          {products &&
            products.map((i: IProduct) => {
              return (
                <option key={i.product_id} data-id={i.product_id} data-price={i.price}>
                  {i.product_name}
                </option>
              );
            })}
        </select>
        <input name="quantity" type="text" placeholder="Количество" />
        <button type="submit">Добавить</button>
      </form>
      <Snackbar open={openSnack} autoHideDuration={4000} onClose={handleClose} message="Сохранено" action={action} />
    </>
  );
}

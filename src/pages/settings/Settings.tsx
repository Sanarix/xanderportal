import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import EditIcon from '@mui/icons-material/Edit';
import { useContext } from 'react';
import { IWorker } from '@/types/user';
import { IProduct } from '@/types/item';
import { ModalContextProps } from '@/types/modal';
import { EditProductModal } from '@/components/Modal';
import { useGetWorkersListQuery } from '@/features/users/usersSlice';
import { useGetProductsQuery } from '@/features/products/productsSlice';
import { ModalContext } from '@/App';

export function Settings() {
  const { data: workers } = useGetWorkersListQuery(null);
  const { data: products } = useGetProductsQuery(null);
  const { handleModalOpen, handleModalClose, setModalBody }: ModalContextProps = useContext(ModalContext);
  const handleClick = (product: IProduct) => {
    setModalBody(<EditProductModal product={product} onClose={handleModalClose} />);
    handleModalOpen();
  };
  return (
    <Paper>
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h4">Рабочие</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <List>
            {workers &&
              workers.map((worker: IWorker) => {
                return (
                  <ListItem key={worker.id}>
                    <ListItemText>{worker.userName}</ListItemText>
                  </ListItem>
                );
              })}
          </List>
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h4">Продукция</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <List>
            {products &&
              products.map((product: IProduct, i: number) => {
                return (
                  <Box key={product.product_id}>
                    <ListItem>
                      <ListItemText>{product.product_name}</ListItemText>
                      <IconButton edge="end" aria-label="comments" onClick={() => handleClick(product)}>
                        <EditIcon />
                      </IconButton>
                    </ListItem>
                    {i + 1 !== products.length && <Divider />}
                  </Box>
                );
              })}
          </List>
        </AccordionDetails>
      </Accordion>
    </Paper>
  );
}

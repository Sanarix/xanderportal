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
import AddIcon from '@mui/icons-material/Add';
import { useContext } from 'react';
import { IWorker } from '@/types/user';
import { IProduct } from '@/types/item';
import { ModalContextProps } from '@/types/modal';
import { EditProductModal, AddProductModal, AddWorkerModal } from '@/components/Modal';
import { useGetWorkersListQuery } from '@/features/users/usersSlice';
import { useGetProductsQuery } from '@/features/products/productsSlice';
import { ModalContext } from '@/App';

export function Settings() {
  const { data: workers } = useGetWorkersListQuery(null);
  const { data: products } = useGetProductsQuery(null);
  const { handleModalOpen, handleModalClose, setModalBody }: ModalContextProps = useContext(ModalContext);
  const handleOpenAddProductModal = () => {
    setModalBody(<AddProductModal onClose={handleModalClose} />);
    handleModalOpen();
  };

  const handleOpenAddWorkerModal = () => {
    setModalBody(<AddWorkerModal onClose={handleModalClose} />);
    handleModalOpen();
  };

  const handleEditProduct = (product: IProduct) => {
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
          <ListItem>
            <ListItemText>
              <Typography variant="h6">Добавить рабочего</Typography>
            </ListItemText>
            <IconButton edge="end" aria-label="comments" onClick={handleOpenAddWorkerModal}>
              <AddIcon />
            </IconButton>
          </ListItem>
          <Divider />
          <List>
            {workers &&
              workers.map((worker: IWorker, i: number) => {
                return (
                  <Box key={worker.id}>
                    <ListItem>
                      <ListItemText>{worker.userName}</ListItemText>
                      <IconButton edge="end" aria-label="comments">
                        <EditIcon />
                      </IconButton>
                    </ListItem>
                    {i + 1 !== workers.length && <Divider />}
                  </Box>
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
            <ListItem>
              <ListItemText>
                <Typography variant="h6">Добавить продукт</Typography>
              </ListItemText>
              <IconButton edge="end" aria-label="comments" onClick={handleOpenAddProductModal}>
                <AddIcon />
              </IconButton>
            </ListItem>
            <Divider />
            {products &&
              products.map((product: IProduct, i: number) => {
                return (
                  <Box key={product.product_id}>
                    <ListItem>
                      <ListItemText>{product.product_name}</ListItemText>
                      <IconButton edge="end" aria-label="comments" onClick={() => handleEditProduct(product)}>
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

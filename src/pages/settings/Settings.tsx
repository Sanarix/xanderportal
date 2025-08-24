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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import { useContext } from 'react';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import { IWorker } from '@/types/user';
import { IProduct } from '@/types/item';
import { ModalContextProps } from '@/types/modal';
import { EditProductModal, AddProductModal, AddWorkerModal, EditWorkerModal } from '@/components/Modal';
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

  const handleEditProduct = (product: IProduct) => {
    setModalBody(<EditProductModal product={product} onClose={handleModalClose} />);
    handleModalOpen();
  };

  const handleOpenAddWorkerModal = () => {
    setModalBody(<AddWorkerModal onClose={handleModalClose} />);
    handleModalOpen();
  };

  const handleOpenEditWorkerModal = (worker: IWorker) => {
    setModalBody(<EditWorkerModal worker={worker} onClose={handleModalClose} />);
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
                      <IconButton edge="end" aria-label="comments" onClick={() => handleOpenEditWorkerModal(worker)}>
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
          </List>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell align="center">Название продукта</TableCell>
                  <TableCell align="center">Цена за шт.</TableCell>
                  <TableCell align="center">Редактировать</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {products &&
                  products.map((product: IProduct) => {
                    return (
                      <TableRow key={product.product_id}>
                        <TableCell align="center">{product.product_name}</TableCell>
                        <TableCell align="center">{product.price}</TableCell>
                        <TableCell align="center">
                          {' '}
                          <IconButton edge="end" aria-label="comments" onClick={() => handleEditProduct(product)}>
                            <EditIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </TableContainer>
        </AccordionDetails>
      </Accordion>
    </Paper>
  );
}

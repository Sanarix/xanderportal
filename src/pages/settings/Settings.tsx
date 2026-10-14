import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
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
import { IWorker } from '@/types/user';
import { IProduct } from '@/types/item';
import { ModalContextProps } from '@/types/modal';
import { useGetWorkersListQuery } from '@/features/users/usersSlice';
import { useGetProductsQuery } from '@/features/products/productsSlice';
import { ModalContext } from '@/App';

const settingsTableSx = {
  height: 'auto',
  '& .MuiTableBody-root .MuiTableRow-root:last-child .MuiTableCell-root': {
    borderBottom: 0,
  },
};

export function Settings() {
  const { data: workers } = useGetWorkersListQuery(null);
  const { data: products } = useGetProductsQuery(null);
  const { handleModalOpen }: ModalContextProps = useContext(ModalContext);
  const handleOpenAddProductModal = () => {
    handleModalOpen({ type: 'addProduct' });
  };

  const handleEditProduct = (product: IProduct) => {
    handleModalOpen({ type: 'editProduct', product });
  };

  const handleOpenAddWorkerModal = () => {
    handleModalOpen({ type: 'addWorker' });
  };

  const handleOpenEditWorkerModal = (worker: IWorker) => {
    handleModalOpen({ type: 'editWorker', worker });
  };
  return (
    <Paper sx={{ mb: 4 }}>
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h4">Рабочие</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <ListItem>
            <ListItemText>
              <Button variant="contained" color="primary" onClick={handleOpenAddWorkerModal}>
                <AddIcon />
                Добавить рабочего
              </Button>
            </ListItemText>
          </ListItem>
          <Divider />
          <TableContainer sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }}>
            <Table sx={settingsTableSx}>
              <TableHead>
                <TableRow>
                  <TableCell align="center">Логин</TableCell>
                  <TableCell align="center">Редактировать</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {workers &&
                  workers.map((worker: IWorker) => {
                    return (
                      <TableRow key={worker.id}>
                        <TableCell align="center">
                          <ListItemText>{worker.userName}</ListItemText>
                        </TableCell>
                        <TableCell align="center">
                          <IconButton
                            edge="end"
                            aria-label="Редактировать"
                            onClick={() => handleOpenEditWorkerModal(worker)}>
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
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h4">Продукция</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <List>
            <ListItem>
              <ListItemText>
                <Button variant="contained" color="primary" onClick={handleOpenAddProductModal}>
                  <AddIcon />
                  Добавить продукт
                </Button>
              </ListItemText>
            </ListItem>
            <Divider />
          </List>
          <TableContainer sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }}>
            <Table sx={settingsTableSx}>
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
                          <IconButton edge="end" aria-label="Редактировать" onClick={() => handleEditProduct(product)}>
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

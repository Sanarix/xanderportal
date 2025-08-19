import { useContext } from 'react';
import {
  Box,
  Fab,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { Edit } from '@mui/icons-material';
import { useGetTodayPlannerByUserIdQuery } from '../../features/products/productsSlice';
import { ModalContext } from '../../App';
import { ModalContextProps, IProduct } from '../../types';
import { AddWorkModal, EditModal } from '../../components';
import { WorkerHomePageProps } from './WorkerHomePageProps.types';

export function WorkerHomePage({ user }: WorkerHomePageProps) {
  const { handleModalOpen, setModalBody }: ModalContextProps = useContext(ModalContext);
  const mobileSettings = useMediaQuery('(max-width: 1024px)');
  const { data: userTodayPlanner = [] } = useGetTodayPlannerByUserIdQuery(user.userId);

  function openAddWorkModal() {
    setModalBody(() => <AddWorkModal user={user} />);
    handleModalOpen();
  }

  function openEditModal(editedItem: IProduct | undefined) {
    setModalBody(() => <EditModal item={editedItem} />);
    handleModalOpen();
  }

  const handleClick = (id: number) => {
    const editedItem = userTodayPlanner?.find((i: IProduct) => i.id === id);
    openEditModal(editedItem);
  };

  return (
    <>
      <Box>
        {userTodayPlanner.length === 0 && (
          <Typography variant="h3" className="admin-home_header">
            Сегодня нет выполненых работ
          </Typography>
        )}
        {userTodayPlanner.length >= 1 && (
          <>
            <Typography variant="h3" align="center" className="home_header" gutterBottom>
              Сделано сегодня
            </Typography>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell align="center">Наименование</TableCell>
                    <TableCell align="center">Кол-во</TableCell>
                    <TableCell align="center">Редактировать</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {userTodayPlanner.map((line: IProduct) => {
                    return (
                      <TableRow key={line.id}>
                        <TableCell align="center">{line.product_name}</TableCell>
                        <TableCell align="center">{line.count} шт.</TableCell>
                        <TableCell align="center">
                          {Boolean(!line.is_calculated) && (
                            <Edit
                              sx={{ position: 'relative, left: 20em', cursor: 'pointer' }}
                              onClick={() => {
                                handleClick(line.id);
                              }}
                            />
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )}
      </Box>
      {mobileSettings ? (
        <Fab
          color="primary"
          aria-label="add"
          sx={{ position: 'fixed', top: '90%', left: '80%', backGroundColor: 'black' }}
          onClick={openAddWorkModal}>
          <AddIcon />
        </Fab>
      ) : (
        <Fab
          color="primary"
          aria-label="add"
          sx={{ position: 'fixed', top: '90%', left: '95%' }}
          onClick={openAddWorkModal}>
          <AddIcon />
        </Fab>
      )}
    </>
  );
}

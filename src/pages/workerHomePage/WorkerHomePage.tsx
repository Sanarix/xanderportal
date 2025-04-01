import { useContext, useEffect, useState } from 'react';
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
import { SERVER_URL } from '../../constants';
import { ModalContext } from '../../App';
import { ModalContextProps } from '../../types';
import { AddWorkModal } from '../../components';
import { WorkerHomePageProps } from './WorkerHomePageProps.types';
import { ICompletedListItem } from './WorkerHomePage.types';

export function WorkerHomePage({ user }: WorkerHomePageProps) {
  const { handleModalOpen, setModalBody }: ModalContextProps = useContext(ModalContext);
  const [completedWorkList, setCompletedWorkList] = useState([]);
  const mobileSettings = useMediaQuery('(max-width: 1024px)');
  function handleOpen() {
    setModalBody(() => <AddWorkModal user={user}></AddWorkModal>);
    handleModalOpen();
  }

  useEffect(() => {
    fetch(`${SERVER_URL}/getCompletedWorkPerToday?userId=${user.userId}`)
      .then((data) => data.json())
      .then((data) => {
        setCompletedWorkList(data);
      })
      .catch(() => {
        prompt('Не удалось выполнить запрос');
      });
  }, []);

  return (
    <>
      <Box>
        {completedWorkList.length === 0 && (
          <Typography variant="h3" className="admin-home_header">
            Сегодня нет выполненых работ
          </Typography>
        )}
        {completedWorkList.length >= 1 && (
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
                  </TableRow>
                </TableHead>
                <TableBody>
                  {completedWorkList.map((line: ICompletedListItem) => {
                    return (
                      <TableRow key={line.id}>
                        <TableCell align="center">{line.product_name}</TableCell>
                        <TableCell align="center">{line.count} шт.</TableCell>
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
          onClick={handleOpen}>
          <AddIcon />
        </Fab>
      ) : (
        <Fab color="primary" aria-label="add" sx={{ position: 'fixed', top: '90%', left: '95%' }} onClick={handleOpen}>
          <AddIcon />
        </Fab>
      )}
    </>
  );
}

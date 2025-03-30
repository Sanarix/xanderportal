import { useContext } from 'react';
import { Fab, useMediaQuery } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { ModalContext } from '../../App';
import { ModalContextProps } from '../../types';
import { AddWorkModal } from '../../components';
import { WorkerHomePageProps } from './WorkerHomePageProps.types';

export function WorkerHomePage({ user }: WorkerHomePageProps) {
  const { handleModalOpen, setModalBody }: ModalContextProps = useContext(ModalContext);
  const mobileSettings = useMediaQuery('(max-width: 1024px)');
  function handleOpen() {
    setModalBody(() => <AddWorkModal user={user}></AddWorkModal>);
    handleModalOpen();
  }

  return (
    <div>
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
    </div>
  );
}

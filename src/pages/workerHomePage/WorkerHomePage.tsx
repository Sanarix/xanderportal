import { useContext } from 'react';
import { Fab } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { ModalContext } from '../../App';
import { ModalContextProps } from '../../types';
import { AddWorkModal } from '../../components';
import { WorkerHomePageProps } from './WorkerHomePageProps.types';

export function WorkerHomePage({ user }: WorkerHomePageProps) {
  const { handleModalOpen, setModalBody }: ModalContextProps = useContext(ModalContext);
  function handleOpen() {
    setModalBody(() => <AddWorkModal user={user}></AddWorkModal>);
    handleModalOpen();
  }

  // function handleModalOpen() {
  //   if (setModalActive && setModalBody) {
  //     setModalBody(<AddWorkModal setModalActive={setModalActive} user={user} />);
  //     setModalActive(true);
  //   }
  // }
  // return (
  //   <>
  //     <div>
  //       {/* <button
  //         onClick={() => {
  //           if (setModalBody && setModalActive) {
  //             setModalBody(<AddWorkModal setModalActive={setModalActive} user={user} />);
  //             setModalActive(true);
  //           }
  //         }}>
  //         Добавить выполненую работу
  //       </button> */}
  //       <Fab
  //         color="primary"
  //         aria-label="add"
  //         sx={{ position: 'fixed', top: '90%', left: '95%' }}
  //         onClick={handleModalOpen}>
  //         <AddIcon />
  //       </Fab>
  //     </div>
  //   </>
  // );
  return (
    <div>
      <Fab color="primary" aria-label="add" sx={{ position: 'fixed', top: '90%', left: '95%' }} onClick={handleOpen}>
        <AddIcon />
      </Fab>
    </div>
  );
}

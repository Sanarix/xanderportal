import { Box, Modal, ModalProps, useMediaQuery } from '@mui/material';
import { useContext } from 'react';
import { ModalContext } from '../../App';
import { ModalContextProps } from '../../types/modal';

export function ModalComponent({ children }: ModalProps) {
  const { isOpenModal, handleModalClose }: ModalContextProps = useContext(ModalContext);
  const mobileSetting = useMediaQuery('(max-width: 1024px)');
  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
    width: mobileSetting ? '100%' : '25%',
    height: mobileSetting ? '50%' : '35%',
  };
  return (
    <Modal
      open={isOpenModal}
      onClose={handleModalClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description">
      <Box sx={style}>{children}</Box>
    </Modal>
  );
}

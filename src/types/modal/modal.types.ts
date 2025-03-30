import { JSX } from 'react';

export interface ModalContextProps {
  // setModalBody?: React.Dispatch<React.SetStateAction<JSX.Element>>;
  // setModalActive?: React.Dispatch<React.SetStateAction<boolean>>;
  handleModalOpen: () => void;
  handleModalClose: () => void;
  isOpenModal: boolean;
  setModalBody: React.Dispatch<React.SetStateAction<JSX.Element>>;
}

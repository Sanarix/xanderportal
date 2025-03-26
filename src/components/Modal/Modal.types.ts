import { JSX } from 'react';

export interface ModalProps {
  onClose: () => void;
  clearModalBody: () => void;
  title: string;
  children: JSX.Element;
}

import { AddProductModal } from './AddProductModal';
import { AddWorkerModal } from './AddWorkerModal';
import { AddWorkModal } from './AddWorkModal/AddWorkModal';
import { EditProductModal } from './EditProductModal';
import { EditModal } from './EditWorkModal';
import { EditWorkerModal } from './EditWorkerModal';
import { ModalState } from '@/types/modal';

interface ModalBodyProps {
  modal: ModalState;
  onClose: () => void;
}

export function ModalBody({ modal, onClose }: ModalBodyProps) {
  switch (modal.type) {
    case 'addWork':
      return <AddWorkModal user={modal.user} />;
    case 'editWork':
      return <EditModal item={modal.item} />;
    case 'addProduct':
      return <AddProductModal onClose={onClose} />;
    case 'editProduct':
      return <EditProductModal product={modal.product} onClose={onClose} />;
    case 'addWorker':
      return <AddWorkerModal onClose={onClose} />;
    case 'editWorker':
      return <EditWorkerModal worker={modal.worker} onClose={onClose} />;
    default:
      return null;
  }
}

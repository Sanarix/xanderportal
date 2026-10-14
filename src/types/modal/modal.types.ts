import { IProduct } from '../item';
import { IUser, IWorker } from '../user';

export type ModalState =
  | { type: 'addWork'; user: IUser }
  | { type: 'editWork'; item: IProduct | undefined }
  | { type: 'addProduct' }
  | { type: 'editProduct'; product: IProduct }
  | { type: 'addWorker' }
  | { type: 'editWorker'; worker: IWorker };

export interface ModalContextProps {
  handleModalOpen: (modal: ModalState) => void;
  handleModalClose: () => void;
  isOpenModal: boolean;
}

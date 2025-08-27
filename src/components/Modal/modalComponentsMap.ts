import { AddWorkModalProps } from './AddWorkModal/AddWorkModal.types';
import { EditModalProps } from './EditWorkModal/EditWorkModal.types';
import { AddWorkModal, EditModal } from './';

interface ModalComponentPropsMap {
  AddWorkModal: AddWorkModalProps;
  EditModal: EditModalProps;
}

export const modalComponentsMap: {
  [K in keyof ModalComponentPropsMap]: React.ComponentType<ModalComponentPropsMap[K]>;
} = {
  AddWorkModal,
  EditModal,
};

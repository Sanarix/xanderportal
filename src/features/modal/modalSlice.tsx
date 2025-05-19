import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AddWorkModalProps } from '../../components/Modal/AddWorkModal/AddWorkModal.types';
import { EditModalProps } from '../../components/Modal/EditModal/EditModal.types';

type componentIdTypes = 'AddWorkModal' | 'EditModal' | '';

interface ModalBodyState {
  componentId: componentIdTypes;
  props: ModalBodyPropsMap | object;
}

interface ModalBodyPropsMap {
  AddWorkModal: AddWorkModalProps;
  EditModal: EditModalProps;
}

interface ModalState {
  isModalOpen: boolean;
  modalBody: ModalBodyState;
}

const initialState: ModalState = {
  isModalOpen: false,
  modalBody: {
    componentId: '',
    props: {},
  },
};

export const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    openModal: (state) => {
      state.isModalOpen = true;
    },
    closeModal: (state) => {
      state.isModalOpen = false;
    },
    setModalContent: (
      state,
      action: PayloadAction<{ componentId: componentIdTypes; props?: Record<string, unknown> }>
    ) => {
      state.modalBody.componentId = action.payload.componentId;
      state.modalBody.props = action.payload.props || {};
    },
    clearModalContent: (state) => {
      state.modalBody.componentId = '';
    },
  },
});

export default modalSlice.reducer;
export const { openModal, closeModal, setModalContent, clearModalContent } = modalSlice.actions;

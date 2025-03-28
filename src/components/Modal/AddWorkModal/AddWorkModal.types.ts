import { IUser } from '../../../types';

export interface AddWorkModalProps {
  user: IUser;
  setModalActive: React.Dispatch<React.SetStateAction<boolean>>;
}

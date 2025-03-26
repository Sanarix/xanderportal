import { IUser } from '../../types/user';

export interface HeaderProps {
  isUser: boolean;
  user: IUser;
  setIsAuth: React.Dispatch<React.SetStateAction<boolean>>;
  isAdmin: boolean;
  setIsAdmin: React.Dispatch<React.SetStateAction<boolean>>;
}

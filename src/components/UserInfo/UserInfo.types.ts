export interface UserInfoProps {
  userName: string;
  setIsAuth: React.Dispatch<React.SetStateAction<boolean>>;
  setIsAdmin: React.Dispatch<React.SetStateAction<boolean>>;
}

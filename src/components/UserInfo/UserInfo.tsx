import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';
import { UserInfoProps } from './UserInfo.types';

export function UserInfo({ userName, setIsAuth, setIsAdmin }: UserInfoProps) {
  function disconnect() {
    setIsAuth(false);
    setIsAdmin(false);
    localStorage.removeItem('currentUser');
  }
  return (
    <div className="user-info">
      <PersonIcon />
      <span className="user-info__username">{userName}</span>
      <button title="disconnect" onClick={disconnect}>
        <LogoutIcon />
      </button>
    </div>
  );
}

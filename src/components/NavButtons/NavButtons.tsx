import { AdminNavButtons } from './AdminNavButtons';
import { NavButtonsProps } from './NavButtons.types';

export function NavButtons({ isAdmin }: NavButtonsProps) {
  return isAdmin ? (
    //For admin
    <>
      <AdminNavButtons />
    </>
  ) : (
    //For workers
    <></>
  );
}

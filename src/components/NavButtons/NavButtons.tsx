import { AdminNavButtons } from './AdminNavButtons';
import { NavButtonsProps } from './NavButtons.types';
import { WorkerNavButtons } from './WorkerNavButtons';

export function NavButtons({ isAdmin }: NavButtonsProps) {
  return isAdmin ? (
    //For admin
    <>
      <AdminNavButtons />
    </>
  ) : (
    //For workers
    <>
      <WorkerNavButtons />
    </>
  );
}

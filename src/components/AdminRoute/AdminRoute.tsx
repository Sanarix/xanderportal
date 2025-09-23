import { Navigate } from 'react-router-dom';
import { IAdminRoute } from './AdminRoute.types';

export function AdminRoute({ isAdmin, forWorker, children }: IAdminRoute) {
  if (forWorker) {
    return forWorker;
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

import { Navigate } from 'react-router-dom';
import { IAdminRoute } from './AdminRoute.types';

export function AdminRoute({ isAdmin, forWorker, children }: IAdminRoute) {
  if (!isAdmin) {
    if (forWorker) {
      return forWorker;
    }
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

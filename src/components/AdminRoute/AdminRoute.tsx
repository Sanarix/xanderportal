import { Navigate } from 'react-router-dom';
import { IAdminRoute } from './AdminRoute.types';

export function AdminRoute({ isAdmin, children }: IAdminRoute) {
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

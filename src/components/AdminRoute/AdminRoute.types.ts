import { JSX } from 'react';

export interface IAdminRoute {
  isAdmin: boolean;
  children: React.ReactNode;
  forWorker?: JSX.Element;
}

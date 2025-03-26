import { JSX } from 'react';

export interface PortalProps {
  id: string;
  children: JSX.Element;
}

export interface CreateContainerProps {
  id: string;
  mountNode?: HTMLElement;
}

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { PortalProps, CreateContainerProps } from './Portal.types';

const PORTAL_ERROR_MSG =
  'There is no portal container in markup. Please add portal container with proper id attribute.';

const Portal = (props: PortalProps) => {
  const { id, children } = props;
  const [container, setContainer] = useState<HTMLElement>();

  useEffect(() => {
    if (id) {
      const portalContainer = document.getElementById(id);
      if (!portalContainer) {
        throw new Error(PORTAL_ERROR_MSG);
      }
      if (portalContainer) {
        setContainer(portalContainer);
      }
    }
  }, [id]);

  return container ? createPortal(children, container) : null;
};

const createContainer = (options: CreateContainerProps) => {
  if (document.getElementById(options.id)) {
    return;
  }
  const { id, mountNode = document.body } = options;
  const portalContainer = document.createElement('div');

  portalContainer.setAttribute('id', id);
  mountNode.appendChild(portalContainer);
};

export { createContainer, PORTAL_ERROR_MSG };
export default Portal;

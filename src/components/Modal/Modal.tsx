import { useEffect, useState, useCallback, useRef, Suspense } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import Portal, { createContainer } from '../Portal/Portal';
import { Loader } from '../../components';
import { ModalProps } from './Modal.types';

const MODAL_CONTAINER_ID = 'modal-container-id';

export function Modal(props: ModalProps) {
  const { onClose, clearModalBody, title, children } = props;
  const rootRef = useRef(null);
  const [isMounted, setMounted] = useState(false);

  const handleClose = useCallback(() => {
    onClose?.();
    clearModalBody?.();
  }, [onClose, clearModalBody]);

  useEffect(() => {
    createContainer({ id: MODAL_CONTAINER_ID });
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleWrapperClick = (event: MouseEvent) => {
      const { target } = event;
      if (target instanceof Node && rootRef.current === target) {
        onClose?.();
        clearModalBody?.();
      }
    };

    const handleEscapePress = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose?.();
        clearModalBody?.();
      }
    };

    window.addEventListener('click', handleWrapperClick);
    window.addEventListener('keydown', handleEscapePress);
    return () => {
      window.removeEventListener('click', handleWrapperClick);
      window.removeEventListener('keydown', handleEscapePress);
    };
  }, [onClose, clearModalBody]);

  return isMounted ? (
    <Portal id={MODAL_CONTAINER_ID}>
      <div className="wrap" ref={rootRef}>
        <div className="content">
          <button title="close" type="button" className="close-button" onClick={handleClose}>
            <CloseIcon />
          </button>
          <p>{title}</p>
          <Suspense fallback={<Loader />}>{children}</Suspense>
        </div>
      </div>
    </Portal>
  ) : null;
}

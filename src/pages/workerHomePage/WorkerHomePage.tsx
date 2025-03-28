import { useContext } from 'react';
import { ModalContext } from '../../App';
import { ModalContextProps } from '../../types';
import { AddWorkModal } from '../../components';
import { WorkerHomePageProps } from './WorkerHomePageProps.types';

export function WorkerHomePage({ user }: WorkerHomePageProps) {
  const { setModalBody, setModalActive }: ModalContextProps = useContext(ModalContext);
  return (
    <>
      <div>
        <button
          onClick={() => {
            if (setModalBody && setModalActive) {
              setModalBody(<AddWorkModal setModalActive={setModalActive} user={user} />);
              setModalActive(true);
            }
          }}>
          Добавить выполненую работу
        </button>
      </div>
    </>
  );
}

import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useEffect, createContext } from 'react';
import { ModalContextProps, IUser } from './types';
import { SERVER_URL } from './constants';
import { LogIn, Main, Report, Payments, Settings, AdminHomePage, WorkerHomePage, Notifications } from './pages';
import { Header, ModalComponent } from './components';

const ModalContext = createContext<ModalContextProps>({
  isOpenModal: false,
  handleModalOpen: function (): void {
    throw new Error('Function not implemented.');
  },
  handleModalClose: function (): void {
    throw new Error('Function not implemented.');
  },
  setModalBody: function (): void {
    throw new Error('Function not implemented.');
  },
});

function App() {
  const user: IUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const [isUser, setIsAuth] = useState(!!user || false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [modalBody, setModalBody] = useState(<></>);

  const [isOpenModal, setOpenModal] = useState(false);
  const handleModalOpen = () => setOpenModal(true);
  const handleModalClose = () => {
    setOpenModal(false);
    setModalBody(<></>);
  };

  useEffect(() => {
    if (user) {
      try {
        fetch(`${SERVER_URL}/checkIsAdmin`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userName: user?.userName,
            password: user?.password,
          }),
        })
          .then((res) => res.json())
          .then((res) => {
            if (!res.errorMessage) {
              setIsAdmin(res.isAdmin);
            } else {
              localStorage.removeItem('currentUser');
              setIsAuth(false);
            }
          });
      } catch (e) {
        alert('Не удалось выполнить запрос на получение прав администратора');
      }
    }
  }, [user]);

  return (
    // <ModalContext.Provider value={{ setModalActive, setModalBody }}>
    <ModalContext.Provider value={{ isOpenModal, handleModalOpen, handleModalClose, setModalBody }}>
      {isOpenModal && (
        // <Modal
        //   onClose={() => {
        //     setModalActive(false);
        //   }}
        //   clearModalBody={() => {
        //     setModalBody(<></>);
        //   }}
        //   title="">
        //   {modalBody}
        // </Modal>
        <ModalComponent open={isOpenModal}>{modalBody}</ModalComponent>
      )}
      <BrowserRouter>
        <Header isUser={isUser} user={user} setIsAuth={setIsAuth} setIsAdmin={setIsAdmin} isAdmin={isAdmin} />
        <Routes>
          <Route element={isUser ? <Main /> : <LogIn setIsAuth={setIsAuth} />}>
            <Route path="/" element={isAdmin && user ? <AdminHomePage /> : <WorkerHomePage user={user} />} />
            {/* <Route path="work" element={<Work />} /> */}
            <Route path="report" element={<Report />} />
            <Route path="payments" element={<Payments />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ModalContext.Provider>
  );
}

export { ModalContext };
export default App;

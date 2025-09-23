import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, createContext } from 'react';
import { ModalContextProps } from './types';
import { LogIn, Main, Report, Payments, Settings, AdminHomePage, WorkerHomePage, Notifications } from './pages';
import { Header, ModalComponent } from './components';
import { useAppSelector } from './app/hooks';
import { WorkerSettings } from '@/pages/settings/workerSettings';
import { AdminRoute } from '@/components/AdminRoute';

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
  const user = useAppSelector((state) => state.auth);
  const isAdmin = useAppSelector((state) => state.auth.isAdmin);
  const isUser = !!user.userName;
  const [modalBody, setModalBody] = useState(<></>);

  const [isOpenModal, setOpenModal] = useState(false);
  const handleModalOpen = () => setOpenModal(true);
  const handleModalClose = () => {
    setOpenModal(false);
    setModalBody(<></>);
  };

  return (
    <BrowserRouter>
      <ModalContext.Provider value={{ isOpenModal, handleModalOpen, handleModalClose, setModalBody }}>
        {isOpenModal && <ModalComponent open={isOpenModal}>{modalBody}</ModalComponent>}
        <Header isUser={!!user.userName} user={user} />
        <Routes>
          <Route element={isUser ? <Main /> : <LogIn />}>
            <Route path="/" element={isAdmin && user ? <AdminHomePage /> : <WorkerHomePage user={user} />} />
            {/* <Route path="work" element={<Work />} /> */}
            <Route
              path="report"
              element={
                <AdminRoute isAdmin={isAdmin}>
                  <Report />
                </AdminRoute>
              }
            />
            <Route
              path="payments"
              element={
                <AdminRoute isAdmin={isAdmin}>
                  <Payments />
                </AdminRoute>
              }
            />
            <Route
              path="notifications"
              element={
                <AdminRoute isAdmin={isAdmin}>
                  <Notifications />
                </AdminRoute>
              }
            />
            <Route
              path="settings"
              element={
                <AdminRoute isAdmin={isAdmin} forWorker={<WorkerSettings />}>
                  <Settings />
                </AdminRoute>
              }
            />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />}></Route>
        </Routes>
      </ModalContext.Provider>
    </BrowserRouter>
  );
}

export { ModalContext };
export default App;

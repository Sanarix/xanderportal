import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState, createContext, lazy, Suspense } from 'react';
import { Box } from '@mui/material';
import { ModalContextProps, ModalState } from './types';
import { LogIn } from './pages/login';
import { Main } from './pages/main';
import { AdminHomePage } from './pages/adminHomePage';
import { WorkerHomePage } from './pages/workerHomePage';
import { Header, ModalComponent } from './components';
import { ModalBody } from './components/Modal/ModalBody';
import { useAppDispatch, useAppSelector } from './app/hooks';
import { userIsAdmin, userLogged, userLoggedOut } from './features/auth/authSlice';
import { AdminRoute } from '@/components/AdminRoute';
import { Loader } from '@/components/Loader';

const Report = lazy(() => import('./pages/report/Report').then((module) => ({ default: module.Report })));
const Payments = lazy(() => import('./pages/payments/Payments').then((module) => ({ default: module.Payments })));
const Notifications = lazy(() =>
  import('./pages/notifications/Notifications').then((module) => ({ default: module.Notifications }))
);
const Settings = lazy(() => import('./pages/settings/Settings').then((module) => ({ default: module.Settings })));
const WorkerSettings = lazy(() =>
  import('./pages/settings/workerSettings/WorkerSettings').then((module) => ({ default: module.WorkerSettings }))
);

const ModalContext = createContext<ModalContextProps>({
  isOpenModal: false,
  handleModalOpen: () => {
    throw new Error('Function not implemented.');
  },
  handleModalClose: () => {
    throw new Error('Function not implemented.');
  },
});

function App() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth);
  const isAdmin = useAppSelector((state) => state.auth.isAdmin);
  const isUser = !!user.userName;
  const [isSessionPending, setIsSessionPending] = useState(true);
  const [modal, setModal] = useState<ModalState | null>(null);

  useEffect(() => {
    let ignore = false;
    fetch(`${process.env.APP_SERVER_URL}/session`, { credentials: 'include' })
      .then(async (response) => {
        if (ignore) {
          return;
        }
        if (response.ok) {
          const session = (await response.json()) as { id: number; userName: string; isAdmin: boolean };
          dispatch(userLogged({ userId: session.id, userName: session.userName }));
          dispatch(userIsAdmin(Boolean(session.isAdmin)));
          return;
        }
        if (response.status === 401) {
          dispatch(userLoggedOut());
        }
      })
      .catch(() => undefined)
      .finally(() => {
        if (!ignore) {
          setIsSessionPending(false);
        }
      });
    return () => {
      ignore = true;
    };
  }, [dispatch]);

  const isOpenModal = modal !== null;
  const handleModalOpen = (next: ModalState) => setModal(next);
  const handleModalClose = () => setModal(null);

  if (isSessionPending) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100dvh' }}>
        <Loader />
      </Box>
    );
  }

  return (
    <BrowserRouter>
      <ModalContext.Provider value={{ isOpenModal, handleModalOpen, handleModalClose }}>
        {modal && (
          <ModalComponent open={isOpenModal}>
            <ModalBody modal={modal} onClose={handleModalClose} />
          </ModalComponent>
        )}
        <Header isUser={!!user.userName} user={user} />
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route element={isUser ? <Main /> : <LogIn />}>
              <Route path="/" element={isAdmin && user ? <AdminHomePage /> : <WorkerHomePage user={user} />} />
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
        </Suspense>
      </ModalContext.Provider>
    </BrowserRouter>
  );
}

export { ModalContext };
export default App;

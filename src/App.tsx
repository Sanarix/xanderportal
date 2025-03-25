import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { useState, useEffect, createContext } from 'react';
// import { SERVER_URL } from './constants';
// import { IUser } from './types';
import { LogIn } from './pages';

// const ModalContext = createContext(null);

function App() {
  // const user: IUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  // const [isUser, setIsAuth] = useState(user || false);
  // const [isAdmin, setIsAdmin] = useState(false);
  // const [isModalActive, setModalActive] = useState(false);
  // const [modalBody, setModalBody] = useState(<></>);

  // useEffect(() => {
  //   if (user) {
  //     try {
  //       fetch(`${SERVER_URL}/checkIsAdmin`, {
  //         method: 'POST',
  //         headers: {
  //           'Content-Type': 'application/json',
  //         },
  //         body: JSON.stringify({
  //           userName: user?.userName,
  //           password: user?.password,
  //         }),
  //       })
  //         .then((res) => res.json())
  //         .then((res) => {
  //           if (!res.errorMessage) {
  //             setIsAdmin(res.isAdmin);
  //           } else {
  //             alert(res.errorMessage);
  //             localStorage.removeItem('currentUser');
  //           }
  //         });
  //     } catch (e) {
  //       alert('Не удалось выполнить запрос на получение прав администратора');
  //     }
  //   }
  // }, [user]);

  return (
    // <ModalContext.Provider value={{ setModalActive, setModalBody }}>
    <BrowserRouter>
      <Routes>
        {/* <Route element={isUser ? <Main /> : <LogIn setIsAuth={setIsAuth} />}>
            <Route path="/" element={isAdmin && user ? <Home /> : <WorkHome user={user} />} />
            <Route path="work" element={<Work />} />
            <Route path="report" element={<Report />} />
            <Route path="payments" element={<Payments />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="settings" element={<Settings />} />
          </Route> */}
        <Route path="/" element={<LogIn />}></Route>
      </Routes>
    </BrowserRouter>
    // </ModalContext.Provider>
  );
}

// export { ModalContext };
export default App;

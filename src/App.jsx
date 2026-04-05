import './App.css';
import { Route, Routes } from "react-router";
import { AllRoutes } from './routes/PageRoutes';
import { ToastContainer } from 'react-toastify';

const App = () => {
  return (
    <>
      <ToastContainer />
      <Routes>
        {
          AllRoutes?.map((item) => (
            <Route exact path={item?.route} element={item?.element} />
          ))
        }
      </Routes>
    </>
  )
}

export default App;

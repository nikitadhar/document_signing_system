import './App.css';
import { BrowserRouter } from 'react-router-dom';
import MainRoutes from './mainroutes/MainRoutes';
import AppTheme from './components/shared-theme/AppTheme';
import axios from "axios";
import { Toaster } from 'react-hot-toast';
axios.defaults.baseURL = "http://localhost:5000/api/v1";
// axios.defaults.baseURL = "https://open-talk-backend.onrender.com/api/v1";
axios.defaults.withCredentials = true;
function App(props) {
  return (
    <div className='flex h-screen'>
      <AppTheme {...props}>
        <Toaster position="top-right" />
        <BrowserRouter>
          <MainRoutes />
        </BrowserRouter>
      </AppTheme>
    </div>
  );
}

export default App;

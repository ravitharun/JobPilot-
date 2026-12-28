
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {
  BrowserRouter,
  HashRouter,
  Routes,
  Route
} from "react-router-dom";

import JobAutomation from './Pages/JobAutomation.tsx';
import PageNotFound from './Pages/PageNotFound.tsx';
import { Provider } from 'react-redux';
import { store } from './Store/store.ts';
import Login from './Pages/Login.tsx';
import Signup from './Pages/SignUp.tsx';
import Profile from './Pages/Profile.tsx';
import Settings from './Pages/Settings.tsx';
import Application from './Pages/Application.tsx';
import UpdateNaukiriProfile from './Pages/UpdateNaukiriProfile.tsx';
import CronJobs from './Pages/CronJobs.tsx';

const isElectron = navigator.userAgent.toLowerCase().includes("electron");

function AppRoutes() {
  return (
    <Routes>
      <Route path="*" element={<PageNotFound />} />
      <Route path="/Profile" element={<Profile />} />
      <Route path="/naukri/update-profile" element={<UpdateNaukiriProfile />} />
      <Route path="/Settings" element={<Settings />} />
      <Route path="/Application" element={<Application />} />
      <Route path="/CronJobs" element={<CronJobs />} />
      <Route path="/" element={<App />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/Automation" element={<JobAutomation />} />
    </Routes>
  );
}

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    {isElectron ? (
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    ) : (
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    )}
  </Provider>
);

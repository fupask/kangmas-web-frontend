import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import LandingPage from './pages/LandingPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import RegisterTukang from './pages/RegisterTukang';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<LandingPage />} />
        </Route>
        
        {/* Admin and Registration Routes */}
        <Route path="/admin">
           <Route index element={<Navigate to="/admin/dashboard" />} />
           <Route path="dashboard" element={<AdminDashboard />} />
           {/* Assume there's a login route. It's mocked here to just go to dashboard on /admin/login */}
           <Route path="login" element={<Navigate to="/admin/dashboard" />} />
        </Route>
        <Route path="/register-tukang" element={<RegisterTukang />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

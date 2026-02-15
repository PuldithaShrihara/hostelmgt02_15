import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PublicLayout from './components/PublicLayout';
import Home from './pages/Home';
import Hostels from './pages/Hostels';
import About from './pages/About';
import Contact from './pages/Contact';

// Existing pages
import LoginSelection from './pages/LoginSelection';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import Register from './pages/Register';
import PaymentPortal from './pages/PaymentPortal';
import FinanceDashboard from './pages/FinanceDashboard';

import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <Router>
      <Toaster position="top-center" reverseOrder={false} />
      <div className="min-h-screen bg-gray-100">
        <Routes>
          {/* Public Routes with Layout */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/hostels" element={<Hostels />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* Auth Routes with Layout */}
            <Route path="/login-selection" element={<LoginSelection />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Protected Dashboard Routes (No Public Layout) */}
          <Route path="/payment" element={<PaymentPortal />} />
          <Route path="/admin/finance" element={<FinanceDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

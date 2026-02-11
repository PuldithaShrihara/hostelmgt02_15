import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import PaymentPortal from './pages/PaymentPortal';
import FinanceDashboard from './pages/FinanceDashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/payment" element={<PaymentPortal />} />
          <Route path="/admin/finance" element={<FinanceDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RestaurantMenu from './pages/RestaurantMenu';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import AdminRestaurant from './pages/AdminRestaurant';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurants/:id" element={<RestaurantMenu />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/restaurants/:id" element={<AdminRestaurant />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

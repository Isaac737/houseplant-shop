import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import ProductListing from './pages/ProductListing';
import CartPage from './pages/CartPage';
import Header from './components/Header';

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage/>} />
        <Route path="/products" element={<><Header/><ProductListing/></>} />
        <Route path="/cart" element={<><Header/><CartPage/></>} />
      </Routes>
    </BrowserRouter>
  );
}
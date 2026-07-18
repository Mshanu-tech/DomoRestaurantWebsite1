import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import MobileBottomNav from './components/layout/MobileBottomNav';
import WhatsAppButton from './components/layout/WhatsAppButton';
import Home from './pages/Home';
import FullMenu from './pages/FullMenu';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <div className="bg-bg text-white font-body min-h-screen">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<FullMenu />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileBottomNav />
    </div>
  );
}

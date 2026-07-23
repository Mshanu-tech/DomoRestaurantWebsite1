import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import MobileBottomNav from './components/layout/MobileBottomNav';
import WhatsAppButton from './components/layout/WhatsAppButton';
import Home from './pages/Home';
import FullMenu from './pages/FullMenu';
import NotFound from './pages/NotFound';
import AboutPage from './pages/mobileView/Aboutpage';
import Gallery from './components/sections/Gallery';
import Contact from './components/sections/Contact';
import Reviews from './pages/mobileView/Reviews';
import DishDetail from './pages/Dishdetail';

export default function App() {
  return (
    <div className="bg-bg text-white font-body min-h-screen">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<FullMenu />} />
          <Route path="/menu/:id" element={<DishDetail />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <div className="hidden lg:block">
        <Footer />
      </div>
      <WhatsAppButton />
      <MobileBottomNav />
    </div>
  );
}

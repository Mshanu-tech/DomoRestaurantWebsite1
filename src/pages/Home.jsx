import Hero from '../components/sections/Hero';
import Stats from '../components/sections/Stats';
import Menu from '../components/sections/Menu';
import About from '../components/sections/About';
import FeaturedDishes from '../components/sections/FeaturedDishes';
import Gallery from '../components/sections/Gallery';
import Testimonials from '../components/sections/Testimonials';
import Chef from '../components/sections/Chef';
import Reservation from '../components/sections/Reservation';
import Contact from '../components/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Menu />
      <About />
      <FeaturedDishes />
      <Gallery />
      <Testimonials />
      <Chef />
      <Reservation />
      <Contact />
    </>
  );
}

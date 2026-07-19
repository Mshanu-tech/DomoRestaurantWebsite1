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
import SpecialDishesScroller from '../components/sections/Specialdishesscroller';

export default function Home() {
  return (
    <>
      <Hero />
      <div className="hidden lg:block">
        <Stats />
      </div>
      <SpecialDishesScroller />
      <div className="hidden lg:block">
        <Menu />
      </div>
      <About />
      <div className="hidden lg:block">
        <FeaturedDishes />
      </div>
      <div className="hidden lg:block">
        <Gallery />
      </div>
      <div className="hidden lg:block">
        <Testimonials />
      </div>
      {/* <Chef /> */}
      <div className="hidden lg:block">
        <Reservation />
      </div>
      <div className="hidden lg:block">
        <Contact />
      </div>
    </>
  );
}

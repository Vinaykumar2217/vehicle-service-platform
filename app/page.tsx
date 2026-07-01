import NavBar from './components/NavBar'
import Hero from './components/Hero'
import VehicleSearch from './components/VehicleSearch'
import Categories from './components/Categories'
import Booking from './components/Booking'
import AIMaintenance from './components/AIMaintenance'
import Rewards from './components/Rewards'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Payment from "./components/Payment";
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <NavBar />
      <div className="pt-20">
        <Hero />
        <VehicleSearch />
        <Categories />
        <Booking />
        <Payment />
        <AIMaintenance />
        <Rewards />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </main>
  )
}
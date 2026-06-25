import { Toaster } from "@/components/ui/sonner";
import Navbar from "./components/restaurant/Navbar";
import Hero from "./components/restaurant/Hero";
import SpecialOffers from "./components/restaurant/SpecialOffers";
import Menu from "./components/restaurant/Menu";
import Reservation from "./components/restaurant/Reservation";
import ChefProfiles from "./components/restaurant/ChefProfiles";
import EventBooking from "./components/restaurant/EventBooking";
import Reviews from "./components/restaurant/Reviews";
import Location from "./components/restaurant/Location";
import Footer from "./components/restaurant/Footer";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      <Hero />
      <SpecialOffers />
      <Menu />
      <ChefProfiles />
      <Reservation />
      <Reviews />
      <EventBooking />
      <Location />
      <Footer />
      <Toaster position="top-center" expand={true} richColors />
    </div>
  );
}

export default App;

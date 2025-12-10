import TopTicker from "./components/TopTicker";
import Navbar from "./components/Navbar";
import SecondaryBar from "./components/SecondaryBar";
import Hero from "./components/Hero";
import NewArrivals from "./components/NewArrivals";
import BrandHighlights from "./components/BrandHighlights";
import ShopByCategory from "./components/ShopByCategory";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Scrolling text bar */}
      <TopTicker />

      {/* Navbar */}
      <Navbar />
       <SecondaryBar />

      {/* Hero section */}
      <Hero />
      <NewArrivals />
      <BrandHighlights/>
      <ShopByCategory/>
      <Footer />
    </main>
  );
}

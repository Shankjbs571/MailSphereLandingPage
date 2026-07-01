import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import ProductShowcase from "../components/ProductShowcase";
import Capabilities from "../components/Capabilities";
import BuiltFor from "../components/BuiltFor";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <ProductShowcase />
      <Capabilities />
      <BuiltFor />
      <CTA />
      <Footer />
    </>
  );
}
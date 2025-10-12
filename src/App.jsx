import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Colors from "./components/Colors";
import Details from "./components/Details";
import Promo from "./components/Promo";
import Footer from "./components/Footer";
import TechSpecs from "./components/TechSpecs";
import Compare from "./components/Compare";


export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Colors />
              <Details />
              <Promo />
            </>
          }
        />
        <Route path="/tech" element={<TechSpecs />} />
        <Route path="/compare" element={<Compare />} />

      </Routes>
      <Footer />
    </>
  );
}

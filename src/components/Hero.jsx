import hero from "../assets/hero.jpg";
import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect } from "react";

export default function Hero() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="text-center bg-gradient-to-b from-gray-900 to-gray-800 py-16 text-white">
      <img
        src={hero}
        alt="Headphones"
        data-aos="zoom-in"
        className="mx-auto w-2/3 max-w-lg drop-shadow-2xl rounded-xl"
      />
      <h1 data-aos="fade-up" className="text-5xl font-extrabold mt-6">
        Resonance
      </h1>
      <h2 data-aos="fade-up" data-aos-delay="200" className="text-3xl font-semibold text-gray-300">
        Aura Pro II
      </h2>
    </section>
  );
}

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import auraPro from "../assets/color1.jpg";
import flowII from "../assets/color2.jpg";

export default function Compare() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section className="bg-gray-50 min-h-screen py-16 text-gray-800">
      {/* عنوان الصفحة */}
      <div className="text-center mb-16" data-aos="fade-up">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">
          Compare Resonance Models
        </h1>
        <p className="text-gray-500">
          Get help choosing. Chat with a Specialist.
        </p>
      </div>

      {/* بطاقتان المقارنة */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto px-6">
        {/* Aura Pro II */}
        <div
          data-aos="fade-right"
          className="bg-white rounded-3xl shadow-sm p-8 text-center hover:shadow-lg transition"
        >
          <h2 className="text-2xl font-bold mb-4">Aura Pro II</h2>
          <img
            src={auraPro}
            alt="Aura Pro II"
            className="w-56 mx-auto mb-6 drop-shadow-md"
          />
          <p className="text-gray-500 mb-4">Starting at $320</p>
          <button className="px-6 py-2 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition">
            Buy Now
          </button>

          <div className="mt-10 text-left text-gray-700 space-y-6">
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-microchip text-gray-500"></i> R1 Chip
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-volume-xmark text-gray-500"></i> 2x more
              Active Noise Cancellation
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-headset text-gray-500"></i> Personalized
              Spatial Audio
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-battery-three-quarters text-gray-500"></i>{" "}
              Up to 17 hours of listening
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-microphone text-gray-500"></i> 5
              microphones total
            </div>
          </div>
        </div>

        {/* Flow II */}
        <div
          data-aos="fade-left"
          className="bg-white rounded-3xl shadow-sm p-8 text-center hover:shadow-lg transition"
        >
          <h2 className="text-2xl font-bold mb-4">Flow II</h2>
          <img
            src={flowII}
            alt="Flow II"
            className="w-52 mx-auto mb-6 drop-shadow-md"
          />
          <p className="text-gray-500 mb-4">Starting at $160</p>
          <button className="px-6 py-2 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition">
            Buy Now
          </button>

          <div className="mt-10 text-left text-gray-700 space-y-6">
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-microchip text-gray-500"></i> R2 Chip
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-volume-xmark text-gray-500"></i> Active
              Noise Cancellation
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-headset text-gray-500"></i>{" "}
              Personalized Spatial Audio
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-droplet text-gray-500"></i> Water
              resistant
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-microphone text-gray-500"></i> Dual
              beamforming microphones
            </div>
          </div>
        </div>
      </div>

      {/* تذييل الصفحة */}
      <div
        data-aos="fade-up"
        className="mt-20 text-center bg-gradient-to-t from-gray-100 to-white py-10"
      >
        <h3 className="text-2xl font-semibold mb-2">
          Sound. Presence. Purpose.
        </h3>
        <p className="text-gray-500 max-w-xl mx-auto">
          Focused on crafting immersive audio experiences.  
          We believe sound should not just be heard — it should move you.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <button className="px-6 py-2 bg-gray-900 text-white rounded-full hover:bg-gray-700 transition">
            Aura Pro II
          </button>
          <button className="px-6 py-2 border border-gray-900 text-gray-800 rounded-full hover:bg-gray-900 hover:text-white transition">
            Flow II
          </button>
        </div>
      </div>
    </section>
  );
}

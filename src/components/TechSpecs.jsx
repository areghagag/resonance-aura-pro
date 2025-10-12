import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import color from "../assets/color1.jpg";

export default function TechSpecs() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const specs = [
    {
      title: "Audio Technology",
      items: [
        "Custom-tuned 40mm transducers drivers for deep bass.",
        "Ultra-low distortion signal processing.",
        "Adaptive Sound Sculpting™ in real-time EQ.",
        "Spatial Audio Calibration with dynamic head tracking.",
        "Natural Voice isolation for calls and immersive listening.",
        "Pressure-balancing acoustic vents for long-wear comfort.",
      ],
    },
    {
      title: "Intelligence",
      items: [
        "Dual noise-targeting microphones.",
        "Internal ear-position mic for personalized tuning.",
        "Proximity & motion sensors for smart usage.",
        "Gesture-aware face sensor for effortless control.",
        "Accelerometer-assisted voice capture for clarity on the move.",
      ],
    },
    {
      title: "Controls",
      items: [
        "Tap once to play/pause or answer a call.",
        "Tap twice to skip forward or end a call.",
        "Tap three times to rewind.",
        "Press and hold to access voice assistant.",
        "Automatic mute when removed, smart resume when worn.",
      ],
    },
    {
      title: "Built For The Elements",
      items: [
        "Rated IPX4 for sweat and weather resistance.",
        "Designed for long sessions, light activity, or relaxed stillness.",
      ],
    },
    {
      title: "Battery",
      items: [
        "Up to 38 hours total listening time with case.",
        "Up to 8 hours on a single charge.",
        "Fast charge in 5 minutes = 2 hours of play.",
        "USB-C charging + Qi-compatible wireless charging.",
        "LED status light + Find My compatible tone alert.",
      ],
    },
    {
      title: "Connectivity",
      items: [
        "Bluetooth 5.3 low-latency audio.",
        "Multipoint connection with auto handoff.",
        "Seamless pairing across all your devices.",
      ],
    },
    {
      title: "Materials",
      items: [
        "100% recycled aluminum in internal frames.",
        "Bio-based mesh ear padding.",
        "Rare earth magnets sourced from reclaimed materials.",
        "Plastic-free, fiber-based packaging.",
        "Assembled in Zero Waste-certified facilities.",
      ],
    },
    {
      title: "Sustainability & Materials",
      items: [
        "Eco-responsible aluminum and mesh components.",
        "Sustainable design practices and packaging.",
        "Zero-waste manufacturing certified.",
      ],
    },
    {
      title: "Power",
      items: [
        "Custom-designed R2 Sound Core chip.",
        "Advanced audio algorithms tuned for emotional clarity.",
        "Neural audio engine for Spatial Audio and Adaptive EQ.",
      ],
    },
  ];

  return (
    <section className="bg-white min-h-screen py-16 text-gray-800">
      {/* Hero / Color Section */}
      <div className="text-center mb-16" data-aos="fade-up">
        <h1 className="text-4xl font-extrabold mb-2">Tech Specs</h1>
        <p className="text-gray-500">Discover the details behind the experience.</p>

        <div className="mt-10 flex flex-col items-center" data-aos="zoom-in">
          <img
            src={color}
            alt="Headphones Color"
            className="w-72 rounded-2xl shadow-lg"
          />
          <div className="flex gap-4 mt-4">
            <span className="w-5 h-5 rounded-full bg-yellow-600"></span>
            <span className="w-5 h-5 rounded-full bg-olive-800"></span>
            <span className="w-5 h-5 rounded-full bg-red-800"></span>
          </div>
        </div>
      </div>

      {/* Specs Sections */}
      <div className="max-w-4xl mx-auto px-6">
        {specs.map((section, index) => (
          <div key={index} data-aos="fade-up" data-aos-delay={index * 100}>
            <h2 className="text-xl font-semibold mb-2 border-l-4 border-gray-800 pl-3">
              {section.title}
            </h2>
            <ul className="text-gray-600 space-y-1 mb-6">
              {section.items.map((item, i) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
            <hr className="border-gray-200 my-6" />
          </div>
        ))}
      </div>

      {/* Footer-like section */}
      <div
        data-aos="fade-up"
        className="mt-16 text-center bg-gradient-to-t from-gray-100 to-white py-10"
      >
        <h3 className="text-2xl font-semibold mb-2">Sound. Presence. Purpose.</h3>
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

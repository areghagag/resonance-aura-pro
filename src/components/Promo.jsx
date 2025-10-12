import promo from "../assets/promo.jpg";
import "aos/dist/aos.css";

export default function Promo() {
  return (
    <section
      className="text-center text-white py-32 bg-cover bg-center relative overflow-hidden"
      style={{ backgroundImage: `url(${promo})` }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10" data-aos="fade-up">
        <h2 className="text-4xl font-extrabold mb-4">Dreamlike Sound</h2>
        <p className="text-lg mb-6">Starting at $320 — Available Now.</p>
        <button
          onClick={() => window.open("https://www.amazon.com", "_blank")}
          className="px-8 py-3 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-200 hover:scale-105 active:scale-95 transition-all duration-300"
        >
          Buy Now
        </button>
      </div>
    </section>
  );
}

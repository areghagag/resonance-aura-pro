import color1 from "../assets/color1.jpg";
import color2 from "../assets/color2.jpg";
import color3 from "../assets/color3.jpg";
import "aos/dist/aos.css";

export default function Colors() {
  const colors = [color1, color2, color3];

  return (
    <section className="text-center py-16 bg-white">
      <h3 data-aos="fade-up" className="text-3xl font-bold mb-4">
        Choose Your Style
      </h3>
      <p data-aos="fade-up" data-aos-delay="150" className="text-gray-600 mb-10">
        Pick a color that fits your vibe.
      </p>
      <div className="flex justify-center gap-8 flex-wrap">
        {colors.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Headphone ${i}`}
            data-aos="zoom-in"
            data-aos-delay={i * 150}
            className="w-52 h-52 object-cover rounded-2xl shadow-md hover:scale-110 hover:shadow-2xl transition-all duration-500"
          />
        ))}
      </div>
    </section>
  );
}

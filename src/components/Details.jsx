import detail1 from "../assets/detail1.jpg";
import detail2 from "../assets/detail2.jpg";
import detail3 from "../assets/detail3.jpg";
import "aos/dist/aos.css";

export default function Details() {
  const details = [detail1, detail2, detail3];

  return (
    <section className="py-20 bg-gray-50 text-center">
      <h2 data-aos="fade-up" className="text-3xl font-bold mb-4">
        Every Detail Matters
      </h2>
      <p data-aos="fade-up" data-aos-delay="200" className="text-gray-600 mb-10 max-w-2xl mx-auto">
        From the stitch to the signal, every component is crafted with precision.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-8 md:px-20">
        {details.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Detail ${i}`}
            data-aos="fade-up"
            data-aos-delay={i * 200}
            className="rounded-xl shadow-lg object-cover hover:scale-105 transition-transform duration-500"
          />
        ))}
      </div>
    </section>
  );
}

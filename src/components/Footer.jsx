export default function Footer() {
  return (
    <footer className="bg-gray-900 py-6 text-center text-gray-400 text-sm">
      <p>© 2025 Resonance. All rights reserved.</p>
      <div className="flex justify-center gap-4 mt-3">
        <a href="#" className="hover:text-white transition"><i className="fa-brands fa-instagram"></i></a>
        <a href="#" className="hover:text-white transition"><i className="fa-brands fa-facebook"></i></a>
        <a href="#" className="hover:text-white transition"><i className="fa-brands fa-twitter"></i></a>
      </div>
    </footer>
  );
}

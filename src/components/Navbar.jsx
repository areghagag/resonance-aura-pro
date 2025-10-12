import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-6 bg-white shadow-sm">
      <Link to="/" className="text-2xl font-bold text-gray-900">
        🎧 Resonance
      </Link>
      <ul className="flex gap-8 text-gray-700 font-medium">
        <li>
          <Link to="/" className="hover:text-gray-900">
            Home
          </Link>
        </li>
        <li>
          <Link to="/tech" className="hover:text-gray-900">
            Tech Specs
          </Link>
        </li>
        <li>
  <Link
    to="/compare"
    className="px-4 py-2 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition"
  >
    Compare
  </Link>
</li>

      </ul>
    </nav>
  );
}

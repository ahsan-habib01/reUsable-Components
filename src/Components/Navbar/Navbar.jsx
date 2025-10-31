import { useState } from 'react';
import { NavLink, Link } from 'react-router';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/products', label: 'All Products' },
    { path: '/my-products', label: 'My Products' },
    { path: '/my-bids', label: 'My Bids' },
    { path: '/create-product', label: 'Create Product' },
  ];

  return (
    <nav className="bg-white  sticky top-0 z-50">
      <div className="w-11/12 mx-auto py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold select-none">
          <span className="text-gray-900">Smart</span>
          <span className="text-purple-600">Deals</span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              end
              className={({ isActive }) =>
                `font-medium transition ${
                  isActive
                    ? 'text-purple-600 border-b-2 border-purple-600 pb-1'
                    : 'text-gray-700 hover:text-black'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="px-5 py-2 border border-purple-600 text-purple-600 rounded-md font-medium hover:bg-purple-50 transition"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-5 py-2 bg-purple-600 text-white rounded-md font-medium hover:bg-purple-700 transition"
          >
            Register
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 py-4 space-y-4 text-center">
          {navLinks.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              end
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block font-medium transition ${
                  isActive
                    ? 'text-purple-600 border-b-2 border-purple-600 inline-block pb-1'
                    : 'text-gray-700 hover:text-black'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <div className="flex flex-col gap-3 items-center pt-3">
            <Link
              to="/login"
              className="w-3/4 py-2 border border-purple-600 text-purple-600 rounded-md font-medium hover:bg-purple-50 transition"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link>
            <Link
              to="/register"
              className="w-3/4 py-2 bg-purple-600 text-white rounded-md font-medium hover:bg-purple-700 transition"
              onClick={() => setMenuOpen(false)}
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

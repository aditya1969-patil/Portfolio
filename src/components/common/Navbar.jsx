import { useState } from "react";
import { Link } from "react-scroll";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "home", label: "Home" },
    { name: "about", label: "About" },
    { name: "skills", label: "Skills" },
    { name: "projects", label: "Projects" },
    { name: "contact", label: "Contact" },
  ];

  return (
    <nav className="bg-gray-900 fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <div className="text-yellow-500 font-bold text-xl">
            Portfolio
          </div>

          {/* Desktop */}
          <div className="hidden md:flex gap-8">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.name}
                smooth={true}
                duration={500}
                offset={-64} 
                spy={true}
                activeClass="text-yellow-400"
                className="!no-underline !hover:no-underline !focus:no-underline cursor-pointer text-sm font-medium text-white hover:text-yellow-400 transition-colors"

              >
                {link.label}
              </Link>
            ))}
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white text-xl"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-900 px-6 py-4 space-y-3">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.name}
              smooth={true}
              duration={500}
              offset={-64}
              spy={true}
              onClick={() => setMenuOpen(false)}
              activeClass="text-yellow-400"
              className="!no-underline !hover:no-underline !focus:no-underline block cursor-pointer text-base font-medium text-white hover:text-yellow-400"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

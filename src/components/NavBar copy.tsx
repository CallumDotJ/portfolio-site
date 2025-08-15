import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

function NewNavBar() {
  const location = useLocation();
  const currentPath = location.pathname;

  const [isShrunk, setIsShrunk] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // Handle scroll up/down for desktop shrinking
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setIsShrunk(true); // Scroll down → shrink
      } else {
        setIsShrunk(false); // Scroll up → expand
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed w-full bg-black shadow z-50 transition-all duration-300 ${
        isShrunk ? "md:h-16" : "md:h-32"
      } h-32 px-6 md:px-20`}
    >
      <div className="flex justify-between md:justify-evenly items-center h-full text-white">
        {/* Logo */}
        <img
          src="newLogo2.png"
          className={`object-cover transition-all duration-300 ${
            isShrunk ? "md:h-12" : "md:h-24"
          } h-full`}
          alt="Logo"
        />

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-4 items-center">
          <a
            href="/"
            className={
              "block text-center font-semibold transition " +
              (currentPath === "/"
                ? "underline underline-offset-5 decoration-cyan-300"
                : "no-underline")
            }
          >
            Home
          </a>
          <div className="border-l-2 h-6 border-gray-400"></div>
          <a
            href="/services"
            className={
              "block text-center font-semibold transition " +
              (currentPath === "/services"
                ? "underline underline-offset-5 decoration-cyan-300"
                : "no-underline")
            }
          >
            Services
          </a>
          <div className="border-l-2 h-6 border-gray-400"></div>
          <a
            href="/projects"
            className={
              "block text-center font-semibold transition " +
              (currentPath === "/projects"
                ? "underline underline-offset-5 decoration-cyan-300"
                : "no-underline")
            }
          >
            Portfolio
          </a>
          <div className="border-l-2 h-6 border-gray-400"></div>
          <a
            href="/contact"
            className={
              "block text-center font-semibold transition " +
              (currentPath === "/contact"
                ? "underline underline-offset-5 decoration-cyan-300"
                : "no-underline")
            }
          >
            Contact
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={toggleMobileMenu}
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Sidebar Menu (slide-in/out) */}
      <div
        className={`md:hidden fixed top-0 right-0 w-64 h-full bg-black shadow-lg z-50 flex flex-col p-6 space-y-4 transition-transform duration-300 transform ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          className="self-end text-white mb-4 text-2xl"
          onClick={toggleMobileMenu}
        >
          ✕
        </button>
        <a
          href="/"
          className={
            "block font-semibold text-white " +
            (currentPath === "/" ? "underline decoration-cyan-300" : "")
          }
          onClick={toggleMobileMenu}
        >
          Home
        </a>
        <a
          href="/services"
          className={
            "block font-semibold text-white " +
            (currentPath === "/services" ? "underline decoration-cyan-300" : "")
          }
          onClick={toggleMobileMenu}
        >
          Services
        </a>
        <a
          href="/projects"
          className={
            "block font-semibold text-white " +
            (currentPath === "/projects" ? "underline decoration-cyan-300" : "")
          }
          onClick={toggleMobileMenu}
        >
          Portfolio
        </a>
        <a
          href="/contact"
          className={
            "block font-semibold text-white " +
            (currentPath === "/contact" ? "underline decoration-cyan-300" : "")
          }
          onClick={toggleMobileMenu}
        >
          Contact
        </a>
      </div>
    </header>
  );
}

export default NewNavBar;

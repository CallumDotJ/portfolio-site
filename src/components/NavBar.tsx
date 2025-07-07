import { Link, useLocation } from "react-router-dom";

function NavBar() {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-300 shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-4">
        <div className="text-xl font-bold">C.J. Development</div>
        <div className="space-x-6 hidden md:flex">
          <Link
            to="/"
            className={`${
              location.pathname === "/"
                ? "text-blue-600 font-semibold"
                : "text-gray-700"
            } hover:text-blue-600`}
          >
            Home
          </Link>
          <Link
            to="/services"
            className={`${
              location.pathname === "/services"
                ? "text-blue-600 font-semibold"
                : "text-gray-700"
            } hover:text-blue-600`}
          >
            Services
          </Link>
          <Link
            to="/contact"
            className={`${
              location.pathname === "/contact"
                ? "text-blue-600 font-semibold"
                : "text-gray-700"
            } hover:text-blue-600`}
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;

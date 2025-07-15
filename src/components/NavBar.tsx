import { useLocation } from "react-router-dom";

function NavBar() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <>
      {/* Top contact bar */}

      {/* Main Header */}
      <header className="text-white px-0 mx-0 top-0 bg-gray-400">
        <div className="flex flex-col items-center w-full">
          {/* Logo */}
          <img
            src={"logo.png"}
            className="w-full max-w-[150px] sm:max-w-[200px] md:max-w-[250px] h-auto object-cover"
            alt="Logo"
          />

          {/* Navigation Links - desktop only */}
          <ul className="md:flex justify-evenly text-white text-base font-medium w-full p-0 m-0">
            <li className="flex-1">
              <a
                href="/"
                style={{ textDecoration: "none" }}
                className={
                  "block w-full text-center no-underline py-3 border border-black  transition " +
                  (currentPath === "/"
                    ? "bg-black text-white"
                    : "text-black hover:bg-white hover:text-black")
                }
              >
                Home
              </a>
            </li>
            <li className="flex-1">
              <a
                href="/services"
                style={{ textDecoration: "none" }}
                className={
                  "block w-full text-center no-underline py-3 border border-black  transition " +
                  (currentPath === "/portfolio"
                    ? "bg-black text-white"
                    : "text-black hover:bg-white hover:text-black")
                }
              >
                Portfolio
              </a>
            </li>
            <li className="flex-1">
              <a
                href="/contact"
                style={{ textDecoration: "none" }}
                className={
                  "block w-full text-center no-underline py-3 border border-black  transition " +
                  (currentPath === "/contact"
                    ? "bg-black text-white"
                    : "text-black hover:bg-white hover:text-black")
                }
              >
                Contact
              </a>
            </li>
          </ul>

          {/* Mobile menu button */}
        </div>
      </header>
    </>
  );
}

export default NavBar;

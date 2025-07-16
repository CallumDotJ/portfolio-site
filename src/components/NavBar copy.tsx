import { useLocation } from "react-router-dom";

function NewNavBar() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <>
      <header className="px-20 bg-gray-300">
        <div className="flex h-30 justify-center w-full bg-gray-300 space-x-3 md:space-x-100 text-gray-800 border-b ">
          <img src="logo.png" className="object-cover "></img>
          <div className="flex py-11 space-x-4 items-center">
            <a
              href="/"
              style={{ textDecoration: "none" }}
              className={
                "block w-full text-center no-underline  border-black  transition font-semibold"
              }
            >
              Home
            </a>
            <div className="border-l-2 h-6 border-gray-400"></div>
            <a
              href="/services"
              style={{ textDecoration: "none" }}
              className={
                "block w-full text-center no-underline   border-black  transition font-semibold"
              }
            >
              Portfolio
            </a>
            <div className="border-l-2 h-6 border-gray-400"></div>
            <a
              href="/contact"
              style={{ textDecoration: "none" }}
              className={
                "block w-full text-center no-underline   border-black  transition font-semibold"
              }
            >
              Contact
            </a>
          </div>
        </div>
      </header>
    </>
  );
}

export default NewNavBar;

import { useLocation } from "react-router-dom";

function NewNavBar() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <>
      <header className="px-20 bg-black shadow">
        <div className="flex h-30 justify-center w-full space-x-3 md:space-x-100 text-white">
          <img src="logo.png" className="object-cover "></img>
          <div className="flex py-11 space-x-4 items-center">
            <a
              href="/"
              className={
                "block w-full text-center  border-black  transition font-semibold " +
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
                "block w-full text-center    border-black  transition font-semibold " +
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
                "block w-full text-center    border-black  transition font-semibold " +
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
                "block w-full text-center  border-black  transition font-semibold " +
                (currentPath === "/contact"
                  ? "underline underline-offset-5 decoration-cyan-300"
                  : "no-underline")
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

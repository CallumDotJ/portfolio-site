import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      {/* Welcome Section */}
      <div className="flex flex-col justify-start ">
        <div className="flex items-center justify-evenly space-x-10 p-10">
          <div className="max-w-xl">
            <h3 className="font-bold text-3xl mb-6">C.J. Development</h3>
            <p className="font-semibold mb-4">
              Modern, high-performance websites for growing businesses
            </p>
            <p className="font-semibold">
              I build custom websites and mobile applications that are fast,
              responsive, and built to convert.
            </p>
            <div className="mt-10 flex space-x-6">
              <Link to="/contact">
                <button className="bg-black text-white px-4 py-2 hover:bg-gray-400 w-40 border rounded-2xl">
                  Contact
                </button>
              </Link>
              <Link to="/projects">
                <button className="bg-black text-white px-4 py-2 hover:bg-gray-400 w-40 rounded-2xl">
                  Projects
                </button>
              </Link>
            </div>
          </div>

          <img
            src="/code.jpg"
            className="w-96 h-auto border rounded-2xl"
            alt="Developer working"
          />
        </div>
      </div>

      {/* Services Section - now properly pushed below */}
      <div className="mt-20 p-10 text-center ">
        <h1 className="text-3xl font-bold mb-4 ">Services</h1>
        <p className="text-lg text-center font-semibold">
          Here’s what I can help you with...
        </p>
        <div className="flex justify-evenly space-x-20 pt-2.5 pb-2 ">
          <ul className="list-disc space-y-1 text-start">
            <li>Custom Website Development</li>
            <li>Custom Application Development</li>
            <li>Website Management</li>
          </ul>
          <ul className="list-disc space-y-1 text-start">
            <li>Website Design</li>
            <li>Mobile Application Design</li>
            <li>SEO Optimisation</li>
          </ul>
        </div>

        <Link to="/services">
          <button className="border-0 bg-black text-white p-2 w-40 rounded-2xl text-center">
            Services
          </button>
        </Link>
        {/* Add service cards or text here */}
      </div>
    </>
  );
}

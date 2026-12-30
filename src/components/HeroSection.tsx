import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <div className="relative bg-gradient-to-r from-purple-600 to-blue-600 h-screen text-white overflow-hidden z-0">
      {/* Background Image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1522252234503-e356532cafd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NzEyNjZ8MHwxfHNlYXJjaHw2fHxjb2RlfGVufDB8MHx8fDE2OTQwOTg0MTZ8MA&ixlib=rb-4.0.3&q=80&w=1080"
          alt=""
          className="object-cover object-center w-full h-full"
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
      </div>

      {/* Foreground content */}
      <div className="relative flex flex-col justify-center items-center h-full text-center px-4">
        <p className="text-cyan-300 font-semibold tracking-wide mb-3">C.J. Development</p>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4 max-w-4xl">
          Software that simplifies your business
        </h1>
        <p className="text-lg text-gray-300 mb-8 max-w-2xl">
          Business automation, API integrations and bespoke software for small businesses and agencies.
        </p>
        <p className="text-sm text-gray-200 mb-6">Fixed-scope automation from £750. No required retainer.</p>
        <Link
          to="/contact"
          className="bg-cyan-300 text-gray-900 hover:bg-cyan-600 py-2 px-6 rounded-full text-lg font-semibold transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg"
        >
          Discuss Your Project
        </Link>
      </div>
    </div>
  );
};

export default HeroSection;

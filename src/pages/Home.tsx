import { Link } from "react-router-dom";
import Card from "../components/Card";
import HeroSection from "../components/HeroSection";
import "animate.css";
import { motion } from "framer-motion";
import Divider from "../components/Divider";

const whyUs = [
  {
    title: "We Design",
    bullets: [
      "Clean, modern layouts tailored to your brand",
      "Mobile-first design that looks great on all devices",
      "Built to convert visitors into customers",
      "Visually consistent and professional presentation",
    ],
  },
  {
    title: "We Deliver",
    bullets: [
      "Fast loading speeds for a smooth user experience",
      "Fully responsive across phones, tablets, and desktops",
      "Reliable, standards-compliant code",
      "Quick turnaround times — on budget and on schedule",
    ],
  },
  {
    title: "We Ensure",
    bullets: [
      "SEO-optimised pages that rank on Google",
      "Meta tags, keywords, and schema in place",
      "Performance and accessibility best practices",
      "Tools for analytics and tracking built in",
    ],
  },
];

export default function Home() {
  return (
    <>
      <HeroSection></HeroSection>
      {/* Welcome Section */}
      <div className="px-4 bg-gradient-to-b from-gray-300 to-gray-500">
        <section id="welcome">
          <div className="flex flex-col justify-start w-full px-4 pt-10">
            <div className="flex flex-col-reverse md:flex-row items-center justify-center md:p-10 gap-10">
              {/* Text Content */}
              <div className="w-full md:max-w-2xl text-center md:text-left">
                <h3 className="font-bold text-3xl mb-6">C.J. Development</h3>
                <p className="font-semibold mb-4">
                  Modern, high-performance websites for growing businesses
                </p>
                <p className="font-semibold">
                  I build custom websites and mobile applications that are fast,
                  responsive, and built to convert.
                </p>
                <div className="mt-15 flex flex-col items-center justify-evenly sm:flex-row sm:justify-baseline gap-4">
                  <Link to="/contact">
                    <button className="bg-black text-white px-4 py-2 hover:bg-gray-400 w-40 border rounded-2xl ">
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
              {/* Image */}
              <img
                src="/code.jpg"
                className="w-full max-w-sm md:w-96 h-auto border rounded-2xl"
                alt="Developer working"
              />
            </div>
          </div>
          <div className="md:py-20 md:px-40 px-8 pt-20">
            <Divider />
          </div>
        </section>
        {/* Services Section - now properly pushed below */}
        <div className="mt-10 md:p-10 p-10 text-center ">
          <h1 className="text-3xl font-bold mb-4 ">Services</h1>
          <p className="text-lg text-center font-semibold">
            Here’s what I can help you with...
          </p>
          <div className="flex flex-col justify-center md:flex-row md:justify-evenly space-x-20 pt-2.5 pb-2">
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
            <button className="border-0 bg-black text-white p-2 mt-3 w-40 rounded-2xl text-center hover:bg-gray-400">
              Services
            </button>
          </Link>
          {/* Add service cards or text here */}
        </div>
        <div className="md:py-20 md:px-40 px-8 pt-20">
          <Divider />
        </div>
        {/*About me section*/}
        <div className="mt-5">
          <h1 className="text-center font-bold text-3xl">About Me</h1>
          <div className="md:max-w-6xl max-h-xl mx-auto p-4 flex flex-col text-left">
            <h2 className="font-semibold mt-3 mb-1 text-2xl">Callum Jackson</h2>
            <p className="font-semibold italic mb-3">
              Software Engineer (Southport, UK)
            </p>
            <p>
              As a dedicated software engineer, I specialise in building fast,
              modern websites and mobile applications. My focus is on helping
              upcoming brands gain online exposure through tailored solutions
              that align with their vision and goals.
            </p>
            <p>
              I take pride in delivering clean, scalable code and professional
              results — every time.
            </p>
          </div>
        </div>
        <div className="md:py-20 md:px-40 px-8 pt-20">
          <Divider />
        </div>
        <section className="mt-5">
          <div>
            <h1 className="text-center font-bold text-3xl mb-6">Why Us?</h1>
          </div>
          <div className="flex flex-col space-y-8 items-center justify-evenly p-5 mb-10">
            {whyUs.map((currentWhy, i) => (
              <Card
                key={i}
                title={currentWhy.title}
                bullets={currentWhy.bullets}
              />
            ))}
          </div>
        </section>

        <section>
          <div className="flex flex-col sm:flex-row md:pr-30 md:space-y-0 space-y-5 justify-center items-center pb-10  space-x-5 ">
            <p className="">
              Let's have a look at the{" "}
              <span className="font-bold">package deals</span>...
            </p>

            <Link to="/services ">
              <motion.button
                className="text-white bg-black px-5 py-3 rounded-lg flex items-center gap-2"
                animate={{
                  x: [0, -3, 3, -2, 2, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  repeatDelay: 2,
                }}
              >
                Next
                <span>→</span>
              </motion.button>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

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
      "Craft visually stunning, modern layouts meticulously tailored to reflect your unique brand identity.",
      "Implement mobile-first, responsive designs that deliver seamless experiences across all devices and screen sizes.",
      "Create intuitive user interfaces focused on driving engagement and converting visitors into loyal customers.",
      "Ensure consistent, polished aesthetics that convey professionalism and build trust with your audience.",
      "Incorporate the latest UX/UI best practices to enhance usability and customer satisfaction.",
    ],
  },
  {
    title: "We Deliver",
    bullets: [
      "Develop fast-loading, high-performance websites optimized to minimize bounce rates and maximize conversions.",
      "Guarantee fully responsive functionality across smartphones, tablets, laptops, and desktops for maximum reach.",
      "Write clean, reliable, and standards-compliant code to ensure cross-browser compatibility and scalability.",
      "Maintain transparent communication with quick turnaround times — delivering projects on budget and ahead of schedule.",
      "Utilize robust testing and quality assurance processes to provide flawless, bug-free results.",
    ],
  },
  {
    title: "We Ensure",
    bullets: [
      "Optimize your site for SEO using strategic keyword research, meta tag implementation, and schema markup to boost search rankings.",
      "Enhance website performance and accessibility to deliver exceptional experiences to all users, including those with disabilities.",
      "Integrate powerful analytics and tracking tools to monitor user behavior, measure ROI, and inform data-driven decisions.",
      "Provide ongoing support and maintenance to keep your website secure, up-to-date, and evolving with your business needs.",
      "Adopt industry best practices for website security, protecting your data and users from emerging threats.",
    ],
  },
];

export default function Home() {
  return (
    <>
      <HeroSection></HeroSection>
      {/* Welcome Section */}
      <div className="text-white bg-black">
        <section id="welcome">
          <div className="flex flex-col justify-start w-full px-4 py-20 bg-black">
            <div className="flex flex-col-reverse md:flex-row items-stretch md:p-10 gap-10">
              {/* Text Content */}
              <div className="w-full md:w-1/2 text-center md:text-left flex flex-col justify-center">
                <h3 className="font-extrabold text-4xl mb-6 text-white">
                  C.J. Development
                </h3>
                <p className="font-semibold mb-4 text-gray-300 text-lg">
                  Delivering modern, high-performance websites tailored for
                  growing businesses.
                </p>
                <p className="font-medium text-gray-400 mb-8">
                  I craft custom websites and mobile applications that are fast,
                  responsive, and designed to convert visitors into customers.
                </p>
                <div className="mt-6 flex flex-col items-center sm:flex-row gap-6">
                  <Link to="/contact">
                    <button className="bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold hover:bg-cyan-600 w-40 transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg">
                      Get In Touch
                    </button>
                  </Link>
                  <Link to="/projects">
                    <button className="bg-transparent border border-cyan-400 text-cyan-400 px-6 py-3 rounded-2xl font-semibold hover:bg-cyan-600 hover:text-black w-40 transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg">
                      See Projects
                    </button>
                  </Link>
                </div>
              </div>

              {/* Image Section */}
              <div className="w-full md:w-1/2 relative min-h-[300px] md:min-h-[500px]">
                <img
                  src="/code.jpg"
                  alt="Developer working"
                  className="w-full h-full object-cover [clip-path:polygon(8%_0,100%_0,100%_100%,0%_100%)]"
                />
              </div>
            </div>
          </div>
        </section>
        {/* Services Section - now properly pushed below */}
        <div className=" md:p-20 p-10 text-center    ">
          <h1 className="text-3xl font-bold mb-4 ">Services</h1>
          <p className="text-lg text-center font-semibold mb-8 text-white">
            Here’s what I can help you with...
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
            {/* Card 1 */}
            <div className="bg-gray-900 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition">
              <h4 className="text-xl font-bold mb-2 text-white">
                Custom Website Development
              </h4>
              <p className="text-gray-400 text-sm">
                Fully tailored websites built with modern technologies for
                performance and scalability.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-gray-900 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition">
              <h4 className="text-xl font-bold mb-2 text-white">
                Custom Application Development
              </h4>
              <p className="text-gray-400 text-sm">
                Bespoke web and mobile applications to meet your unique business
                requirements.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-gray-900 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition">
              <h4 className="text-xl font-bold mb-2 text-white">
                Website Management
              </h4>
              <p className="text-gray-400 text-sm">
                Ongoing updates, security, and performance monitoring so your
                site runs smoothly.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-gray-900 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition">
              <h4 className="text-xl font-bold mb-2 text-white">
                Website Design
              </h4>
              <p className="text-gray-400 text-sm">
                Modern, user-friendly designs focused on aesthetics and
                usability.
              </p>
            </div>

            {/* Card 5 */}
            <div className="bg-gray-900 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition">
              <h4 className="text-xl font-bold mb-2 text-white">
                Mobile Application Design
              </h4>
              <p className="text-gray-400 text-sm">
                Engaging, intuitive mobile interfaces that enhance user
                experience.
              </p>
            </div>

            {/* Card 6 */}
            <div className="bg-gray-900 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition">
              <h4 className="text-xl font-bold mb-2 text-white">
                SEO Optimisation
              </h4>
              <p className="text-gray-400 text-sm">
                Improve search rankings and drive more organic traffic to your
                website.
              </p>
            </div>
          </div>

          <Link to="/services">
            <button className="border-0 bg-cyan-300  text-black p-2 mt-3 w-40 rounded-2xl text-center hover:bg-cyan-600 transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg">
              Services
            </button>
          </Link>
          {/* Add service cards or text here */}
        </div>

        {/*About me section*/}

        <section className="bg-black py-20 px-6 md:px-20 text-white max-w-7xl mx-auto">
          <h2 className="text-4xl font-extrabold text-center mb-8">
            More Than Code — We Build Your Digital Future
          </h2>
          <p className="text-center max-w-3xl mx-auto mb-16 text-gray-300">
            We combine creativity, technology, and strategy to craft websites
            and apps that don't just look great but drive measurable business
            growth.
          </p>

          <div className="grid gap-12 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <svg
                className="w-12 h-12 mb-4 text-cyan-400" /* your design icon */
              />
              <h3 className="text-xl font-semibold mb-2">
                Design with Purpose
              </h3>
              <p className="text-gray-400 max-w-sm">
                Clean, intuitive designs tailored to your brand and optimized
                for conversion.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <svg
                className="w-12 h-12 mb-4 text-cyan-400" /* performance icon */
              />
              <h3 className="text-xl font-semibold mb-2">Built to Perform</h3>
              <p className="text-gray-400 max-w-sm">
                Lightning-fast, reliable code that ensures smooth user
                experiences across all devices.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <svg
                className="w-12 h-12 mb-4 text-cyan-400" /* trust/security icon */
              />
              <h3 className="text-xl font-semibold mb-2">Trusted Partner</h3>
              <p className="text-gray-400 max-w-sm">
                Ongoing support, SEO best practices, and analytics integrations
                to help your business grow.
              </p>
            </div>
          </div>

          <div className="text-center mt-16">
            <a
              href="/contact"
              className="inline-block bg-cyan-400 text-black font-bold px-8 py-3 rounded-lg hover:bg-cyan-600 transition"
            >
              Let’s Talk About Your Project
            </a>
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
                className="bg-cyan-300  text-black px-5 py-3 rounded-lg flex items-center gap-2"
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

import React from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";
import HeroSection from "../components/HeroSection";
import "animate.css";
import { motion } from "framer-motion";
import Divider from "../components/Divider";
import { Code, Globe, Layout, Search, Smartphone, Wrench } from "lucide-react";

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

const services = [
  {
    title: "Custom Website Development",
    icon: <Globe className="w-10 h-10 text-cyan-400" />,
    description:
      "Tailored websites designed for performance, scalability, and your brand’s unique needs.",
    price: "From £300",
    features: [
      "Responsive on all devices",
      "SEO-friendly structure",
      "Fast loading speeds",
      "Clean, maintainable code",
    ],
  },
  {
    title: "Web Application Development",
    icon: <Code className="w-10 h-10 text-cyan-400" />,
    description:
      "Bespoke web apps built to power your operations and engage users effectively.",
    price: "From £450",
    features: [
      "Custom backend systems",
      "Secure authentication",
      "Real-time features",
      "Scalable architecture",
    ],
  },
  {
    title: "Mobile Application Development",
    icon: <Smartphone className="w-10 h-10 text-cyan-400" />,
    description:
      "Cross-platform mobile apps with sleek UI and high performance.",
    price: "From £500",
    features: [
      "iOS & Android compatible",
      "Optimised performance",
      "User-friendly design",
      "Integration with APIs",
    ],
  },
  {
    title: "Website Maintenance & Support",
    icon: <Wrench className="w-10 h-10 text-cyan-400" />,
    description:
      "Keep your site secure, fast, and up-to-date with ongoing maintenance.",
    price: "From £25/mo",
    features: [
      "Security updates",
      "Performance monitoring",
      "Content updates",
      "Bug fixes",
    ],
  },
  {
    title: "UI/UX Design",
    icon: <Layout className="w-10 h-10 text-cyan-400" />,
    description:
      "Intuitive and visually stunning interfaces to delight your users.",
    price: "From £150",
    features: [
      "Wireframes & prototypes",
      "Pixel-perfect designs",
      "User testing",
      "Accessibility-focused",
    ],
  },
  {
    title: "SEO Optimisation",
    icon: <Search className="w-10 h-10 text-cyan-400" />,
    description:
      "Boost your visibility and reach the right audience organically.",
    price: "From £100",
    features: [
      "Keyword research",
      "Meta & schema optimisation",
      "Technical SEO audits",
      "Speed improvements",
    ],
  },
];

const faqData = [
  {
    question: "How long does it take to build a website?",
    answer:
      "Typically, small to medium websites take between 2 to 6 weeks depending on complexity and requirements.",
  },
  {
    question: "Do you offer custom designs or use templates?",
    answer:
      "All websites and applications are custom-designed to fit your brand and goals — no generic templates.",
  },
  {
    question: "Will my website be mobile-friendly?",
    answer:
      "Absolutely! Every project is built with a mobile-first approach to ensure seamless performance on all devices.",
  },
  {
    question: "Can you help with SEO and digital marketing?",
    answer:
      "Yes, SEO optimisation is one of our core services to help boost your site’s visibility and organic reach.",
  },
  {
    question: "Do you provide ongoing support and maintenance?",
    answer:
      "We offer maintenance packages to keep your site secure, updated, and performing optimally after launch.",
  },
];

function FAQSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  return (
    <section className="bg-black text-white max-w-7xl mx-auto py-20 px-6 md:px-20">
      <h2 className="text-4xl font-extrabold text-center mb-12">
        Frequently Asked Questions
      </h2>
      <div className="max-w-4xl mx-auto space-y-4">
        {faqData.map((faq, index) => (
          <div key={index} className="border border-cyan-500 rounded-lg">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full text-left px-6 py-4 flex justify-between items-center focus:outline-none"
            >
              <span className="font-semibold text-lg">{faq.question}</span>
              <span className="text-cyan-400 font-bold text-2xl">
                {openIndex === index ? "−" : "+"}
              </span>
            </button>
            {openIndex === index && (
              <div className="px-6 pb-4 text-gray-300">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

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
        {/* Services Section */}
        <div className=" md:p-20 p-10 text-center    ">
          <h1 className="text-3xl font-bold mb-4 ">Services</h1>
          <p className="text-lg text-center font-semibold mb-8 text-white">
            Here’s what I can help you with...
          </p>

          <div className="grid gap-8 md:grid-cols-3">
            {services.map((service, i) => (
              <div
                key={i}
                className="bg-gray-900 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition"
              >
                <h3 className="text-xl font-bold mb-2 flex items-center space-x-3">
                  {service.icon}
                  <span>{service.title}</span>
                </h3>
                <p className="text-gray-400 mb-4">{service.description}</p>
                <p className="text-cyan-400 font-semibold">{service.price}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/contact">
              <button className="bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold hover:bg-cyan-600 transition">
                Request a Quote
              </button>
            </Link>
          </div>
        </div>

        {/* About me section */}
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

        {/* FAQ Section */}
        <FAQSection />

        {/* Package Deals Section */}
        <section>
          <div className="flex flex-col sm:flex-row md:pr-30 md:space-y-0 space-y-5 justify-center items-center pb-10 space-x-5 ">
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

import React from "react";
import { Link } from "react-router-dom";

import HeroSection from "../components/HeroSection";
import "animate.css";
import { motion } from "framer-motion";

import {
  Code,
  Globe,
  Layout,
  Search,
  Smartphone,
  Wrench,
  Star,
} from "lucide-react";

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
    price: "From",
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
      "Typically, small to medium websites take between 1 to 6 weeks depending on complexity and requirements.",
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
                  <Link
                    to="/projects"
                    className="inline-block bg-transparent border border-cyan-400 text-cyan-400 px-6 py-3 rounded-2xl font-semibold hover:bg-cyan-600 hover:text-black w-40 text-center transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg"
                  >
                    See Projects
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
                {/* <p className="text-cyan-400 font-semibold">{service.price}</p> */}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-0">
          <Link to="/contact">
            <button className="bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold hover:bg-cyan-600 transition">
              Request a Quote
            </button>
          </Link>
        </div>

        {/* Why Choose Us Section */}
        <section className=" py-20 px-6 md:px-20 text-white max-w-7xl mx-auto">
          <h2 className="text-4xl font-extrabold text-center mb-12">
            Why Choose C.J. Development?
          </h2>

          <div className="grid gap-12 md:grid-cols-3">
            <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl hover:shadow-lg transition">
              <Globe className="w-12 h-12 mb-4 text-cyan-400" />
              <h3 className="text-xl font-semibold mb-2">
                Affordable & Transparent
              </h3>
              <p className="text-gray-300 max-w-xs">
                Get high-quality websites starting from just £500 — no hidden
                costs, just value.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl hover:shadow-lg transition">
              <Code className="w-12 h-12 mb-4 text-cyan-400" />
              <h3 className="text-xl font-semibold mb-2">
                Latest Technologies
              </h3>
              <p className="text-gray-300 max-w-xs">
                I build with modern frameworks, tools, and best practices to
                future-proof your project.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl hover:shadow-lg transition">
              <Smartphone className="w-12 h-12 mb-4 text-cyan-400" />
              <h3 className="text-xl font-semibold mb-2">Fast Turnaround</h3>
              <p className="text-gray-300 max-w-xs">
                Quick and efficient development ensures your website is live and
                generating results faster.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl hover:shadow-lg transition">
              <Layout className="w-12 h-12 mb-4 text-cyan-400" />
              <h3 className="text-xl font-semibold mb-2">
                Responsive & Mobile-Friendly
              </h3>
              <p className="text-gray-300 max-w-xs">
                Every project is designed to work flawlessly across all devices
                and screen sizes.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl hover:shadow-lg transition">
              <Wrench className="w-12 h-12 mb-4 text-cyan-400" />
              <h3 className="text-xl font-semibold mb-2">Ongoing Support</h3>
              <p className="text-gray-300 max-w-xs">
                I provide maintenance and updates so your website stays secure,
                fast, and evolving with your business.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl hover:shadow-lg transition">
              <Search className="w-12 h-12 mb-4 text-cyan-400" />
              <h3 className="text-xl font-semibold mb-2">
                SEO & Performance Focused
              </h3>
              <p className="text-gray-300 max-w-xs">
                Optimized for speed, search engines, and conversions to help
                your business grow online.
              </p>
            </div>
          </div>
        </section>

        {/* Past Work / Featured Project Section */}
        <section className="py-20 px-6 md:px-20 text-white max-w-7xl mx-auto">
          <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-10 p-8 md:p-12 items-center">
              {/* Left */}
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-black/40 text-xs font-bold tracking-wide mb-4">
                  ⭐ PAST WORK / FLAGSHIP PROJECT
                </div>

                <h2 className="text-4xl font-extrabold mb-4">
                  Auberge Brasserie Website Rebuild
                </h2>

                <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                  A full redesign + rebuild for a busy restaurant. I handled the{" "}
                  <span className="text-white font-semibold">
                    migration from the old website
                  </span>
                  , set up{" "}
                  <span className="text-white font-semibold">
                    hosting + ongoing maintenance
                  </span>
                  , and built a{" "}
                  <span className="text-white font-semibold">
                    mini CMS for fast updates
                  </span>{" "}
                  so the team can change menus/navigation without a full
                  rebuild.
                </p>

                <div className="grid sm:grid-cols-3 gap-4 mb-8">
                  <div className="bg-black/40 border border-white/10 rounded-xl p-4">
                    <p className="text-sm text-gray-300">Dynamic mini CMS</p>
                    <p className="font-bold text-white">Menus + Navigation</p>
                  </div>
                  <div className="bg-black/40 border border-white/10 rounded-xl p-4">
                    <p className="text-sm text-gray-300">Migration</p>
                    <p className="font-bold text-white">Old → New Site</p>
                  </div>
                  <div className="bg-black/40 border border-white/10 rounded-xl p-4">
                    <p className="text-sm text-gray-300">Ongoing</p>
                    <p className="font-bold text-white">Hosting & Support</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/projects"
                    className="inline-flex justify-center items-center bg-cyan-400 text-black font-semibold px-8 py-3 rounded-2xl hover:bg-cyan-300 transition transform hover:scale-[1.02]"
                  >
                    View Projects
                  </Link>

                  {/* Optional: direct live link */}
                  <a
                    href="https://www.aubergebrasserie.co.uk/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex justify-center items-center bg-transparent border border-cyan-400 text-cyan-400 font-semibold px-8 py-3 rounded-2xl hover:bg-cyan-600 hover:text-black transition transform hover:scale-[1.02]"
                  >
                    View Live
                  </a>
                </div>
              </div>

              {/* Right */}
              <div className="relative">
                <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                  <img
                    src="/projects/auberge.png"
                    alt="Auberge Brasserie website preview"
                    className="w-full h-[320px] md:h-[380px] object-cover"
                  />
                </div>

                {/* subtle overlay label */}
                <div className="absolute -bottom-4 left-6 bg-black/70 border border-white/10 px-4 py-2 rounded-xl text-sm text-gray-200">
                  Restaurant website • CMS-powered menus • Maintenance included
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 px-6 md:px-20 text-white max-w-6xl mx-auto rounded-2xl mt-12">
          <h2 className="text-4xl font-extrabold text-center mb-12">
            Testimonials
          </h2>
          <div className="bg-gray-800 border border-cyan-500/30 rounded-xl p-8 shadow-lg text-center">
            {/* Stars */}
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="text-yellow-400 fill-yellow-400 w-6 h-6"
                />
              ))}
            </div>

            {/* Review Text */}
            <p className="text-lg italic text-gray-300 mb-6">
              "Callum was brilliant to work with. Communication was great, he
              explained everything clearly, and the site was up and running much
              quicker than I expected.
              <br />
              <br />
              The price was very affordable, and as soon as the website went
              live, customers were already mentioning it. I’d 100% recommend
              Callum to any small business owner looking for a reliable and
              friendly web developer."
            </p>

            {/* Reviewer */}
            <h4 className="font-bold text-cyan-400">
              — J Jackson Decor & Joinery
            </h4>
          </div>
        </section>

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
            <Link
              to="/contact"
              className="inline-block bg-cyan-400 text-black font-bold px-8 py-3 rounded-lg hover:bg-cyan-600 transition"
            >
              Let’s Talk About Your Project
            </Link>
          </div>
        </section>

        {/* SALE / Promo Section */}
        <section className="bg-gradient-to-r from-cyan-500 to-blue-600 text-black py-16 px-6 md:px-20 text-center rounded-2xl shadow-lg max-w-6xl mx-auto mt-12">
          <h2 className="text-4xl font-extrabold mb-4">
            🔥 Limited Time Offer
          </h2>
          <p className="text-lg font-semibold mb-6">
            Get your professional business website starting from just
            <span className="text-white font-bold"> £300 </span>!
          </p>
          <p className="max-w-2xl mx-auto text-black/90 mb-8">
            Normally priced at £499+, this special deal gives you a fast,
            responsive, and SEO-friendly site — perfect for small businesses
            looking to make a big impact online without breaking the bank.
          </p>
          <Link to="/contact">
            <button className="bg-black text-cyan-400 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-900 transition transform hover:scale-105 shadow-md">
              Claim This Deal
            </button>
          </Link>
        </section>

        {/* FAQ Section */}
        <FAQSection />

        {/* Package Deals Section */}
        <section>
          <div className="flex flex-col sm:flex-row md:pr-30 md:space-y-0 space-y-5 justify-center items-center pb-10 space-x-5 ">
            <p className="">
              Let's have a look at the <span className="font-bold">deals</span>
              ...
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

import React from "react";
import { Link } from "react-router-dom";

import HeroSection from "../components/HeroSection";
import "animate.css";

import { Code, Globe, Layout, Search, Smartphone, Wrench, Star } from "lucide-react";
import { services } from "../data/services";

const faqData = [
  {
    question: "What can you automate?",
    answer:
      "Examples include recurring reports, spreadsheet processing, moving data between tools, sending notifications and replacing repetitive manual steps. I’ll assess whether automation is practical for your specific process.",
  },
  {
    question: "How much does an automation project cost?",
    answer:
      "A small, clearly defined workflow starts from £750. I agree the scope, deliverables and fixed price with you before development starts. Any required third-party subscriptions or hosting costs are quoted separately.",
  },
  {
    question: "How long will my project take?",
    answer:
      "It depends on the scope, access to your existing systems and testing requirements. We agree a realistic delivery date at the start rather than promising a turnaround before understanding the work.",
  },
  {
    question: "Can you work with the software I already use?",
    answer:
      "Yes, where the tools provide suitable APIs or other supported integration options. I’ll check compatibility and discuss any constraints before quoting.",
  },
  {
    question: "Will I need an ongoing contract?",
    answer:
      "No ongoing retainer is required for a fixed-scope project. I provide a documented handover and agree any post-delivery support separately.",
  },
  {
    question: "Do you work with agencies?",
    answer:
      "Yes. I can take on individual backend, automation or full-stack projects with an agreed scope and handover, including work within an existing codebase.",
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
              type="button"
              aria-expanded={openIndex === index}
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
                  Practical software that helps small businesses save time and reduce repetitive work.
                </p>
                <p className="font-medium text-gray-400 mb-8">
                  I’m Callum, an independent software engineer. I build business automations, connect existing systems and develop bespoke tools. I also take on fixed-scope development projects for agencies.
                </p>
                <div className="mt-6 flex flex-col items-center sm:flex-row gap-6">
                  <Link to="/contact" className="inline-block text-center bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold hover:bg-cyan-600 w-40 transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg">
                    Get In Touch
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
          <h2 className="text-3xl font-bold mb-4">Services</h2>
          <p className="text-lg text-center font-semibold mb-8 text-white">
            From a single automated workflow to a bespoke application, with a clear scope agreed upfront.
          </p>

          <div className="grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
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
        </div>

        <div className="text-center mt-0">
          <Link to="/contact" className="inline-block bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold hover:bg-cyan-600 transition">
            Request a Quote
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
                Fixed-Scope Projects
              </h3>
              <p className="text-gray-300 max-w-xs">
                A clear scope, agreed deliverables and a fixed quote before work begins.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl hover:shadow-lg transition">
              <Code className="w-12 h-12 mb-4 text-cyan-400" />
              <h3 className="text-xl font-semibold mb-2">
                Built for Your Business
              </h3>
              <p className="text-gray-300 max-w-xs">
                I choose practical tools and integrations that suit your existing systems and business needs.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl hover:shadow-lg transition">
              <Smartphone className="w-12 h-12 mb-4 text-cyan-400" />
              <h3 className="text-xl font-semibold mb-2">Clear Delivery</h3>
              <p className="text-gray-300 max-w-xs">
                A realistic timeline and defined acceptance criteria, agreed before development.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl hover:shadow-lg transition">
              <Layout className="w-12 h-12 mb-4 text-cyan-400" />
              <h3 className="text-xl font-semibold mb-2">
                Usable by Your Team
              </h3>
              <p className="text-gray-300 max-w-xs">
                Straightforward tools that fit into the way your team works.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl hover:shadow-lg transition">
              <Wrench className="w-12 h-12 mb-4 text-cyan-400" />
              <h3 className="text-xl font-semibold mb-2">Documented Handover</h3>
              <p className="text-gray-300 max-w-xs">
                Documentation and an agreed handover so you know how to use the solution, without a required retainer.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl hover:shadow-lg transition">
              <Search className="w-12 h-12 mb-4 text-cyan-400" />
              <h3 className="text-xl font-semibold mb-2">
                Reliability & Performance
              </h3>
              <p className="text-gray-300 max-w-xs">
                Testing and sensible error handling, with performance and maintainability in mind.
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
          </div>
        </section>

        {/* About me section */}
        <section className="bg-black py-20 px-6 md:px-20 text-white max-w-7xl mx-auto">
          <h2 className="text-4xl font-extrabold text-center mb-8">
            Software That Solves Real Problems
          </h2>
          <p className="text-center max-w-3xl mx-auto mb-16 text-gray-300">
            I focus on making the day-to-day work of a business simpler, whether that means automating a manual task, connecting two systems or building a tool your team can use.
          </p>

          <div className="grid gap-12 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <Search className="w-12 h-12 mb-4 text-cyan-400" />
              <h3 className="text-xl font-semibold mb-2">
                Understand the Problem
              </h3>
              <p className="text-gray-400 max-w-sm">
                We identify the repetitive process, bottleneck or feature that needs attention.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <Code className="w-12 h-12 mb-4 text-cyan-400" />
              <h3 className="text-xl font-semibold mb-2">Built to Perform</h3>
              <p className="text-gray-400 max-w-sm">
                I build and test a solution against the agreed requirements.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <Wrench className="w-12 h-12 mb-4 text-cyan-400" />
              <h3 className="text-xl font-semibold mb-2">Handover with Confidence</h3>
              <p className="text-gray-400 max-w-sm">
                You get a clear handover and documentation. Any additional work is scoped separately.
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

        {/* Fixed-scope automation offer */}
        <section className="bg-gradient-to-r from-cyan-500 to-blue-600 text-black py-16 px-6 md:px-20 text-center rounded-2xl shadow-lg max-w-6xl mx-auto mt-12">
          <h2 className="text-4xl font-extrabold mb-4">
            Automate One Business Process
          </h2>
          <p className="text-lg font-semibold mb-6">
            Fixed-scope automation projects starting from <span className="text-white font-bold">£750</span>.
          </p>
          <p className="max-w-2xl mx-auto text-black/90 mb-8">
            Tell me about one repetitive task. I’ll check whether it can be automated, agree the scope and fixed price, then build, test and hand over the workflow. No ongoing retainer required.
          </p>
          <Link to="/contact" className="inline-block bg-black text-cyan-400 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-900 transition transform hover:scale-105 shadow-md">
            Discuss Your Workflow
          </Link>
        </section>

        {/* FAQ Section */}
        <FAQSection />

        {/* Services link */}
        <section>
          <div className="flex flex-col sm:flex-row md:pr-30 md:space-y-0 space-y-5 justify-center items-center pb-10 space-x-5 ">
            <p className="">
              Explore the <span className="font-bold">services</span> and find the right fit for your project.
            </p>

            <Link
              to="/services"
              className="bg-cyan-300 text-black px-5 py-3 rounded-lg flex items-center gap-2 hover:bg-cyan-400 transition"
            >
              View Services <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

import { Link } from "react-router-dom";
import { services } from "../data/services";

export default function Services() {
  return (
    <div className="bg-black text-white py-55 px-6 md:px-20">
      <h1 className="text-5xl font-extrabold text-center mb-4">
        Software & Automation Services
      </h1>
      <p className="text-gray-300 text-lg text-center max-w-3xl mx-auto mb-16">
        Practical software engineering for small businesses and agencies.
        Every project starts with an agreed scope and fixed quote.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {services.map((service, index) => (
          <div
            key={service.title}
            className={`bg-zinc-900 rounded-2xl p-8 border hover:border-cyan-400 transition-all group flex flex-col ${index === 0 ? "border-cyan-400" : "border-zinc-800"}`}
          >
            <div className="mb-6">{service.icon}</div>
            <h2 className="text-2xl font-bold mb-2 group-hover:text-cyan-400 transition">
              {service.title}
            </h2>
            <p className="text-gray-400 mb-4">{service.description}</p>
            <p className="text-cyan-400 font-semibold mb-6">{service.price}</p>
            <ul className="space-y-2 text-gray-400 mb-6">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span className="text-cyan-400" aria-hidden="true">•</span>
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="mt-auto inline-block text-center border border-cyan-400 text-cyan-400 font-semibold px-6 py-3 rounded-xl hover:bg-cyan-400 hover:text-black transition"
            >
              Discuss Your Project
            </Link>
          </div>
        ))}
      </div>

      <section className="bg-cyan-900 py-16 px-6 md:px-20 text-white rounded-2xl shadow-lg max-w-7xl mx-auto my-20">
        <h2 className="text-4xl font-extrabold text-center mb-4">
          A Clear Scope, From Start to Handover
        </h2>
        <p className="text-gray-200 text-center max-w-3xl mx-auto mb-12">
          A small automation starts from £750. The final quote depends on the workflow,
          integration access and testing requirements. Any external software or hosting
          costs are agreed separately.
        </p>
        <div className="grid gap-8 md:grid-cols-3 text-center">
          <div className="p-6 bg-cyan-800/50 rounded-xl">
            <h3 className="font-semibold text-xl">1. Scope</h3>
            <p className="text-gray-200 mt-2">
              Share one manual task or technical problem. We agree the inputs,
              desired output, acceptance criteria, timescale and fixed price.
            </p>
          </div>
          <div className="p-6 bg-cyan-800/50 rounded-xl">
            <h3 className="font-semibold text-xl">2. Build & Test</h3>
            <p className="text-gray-200 mt-2">
              I implement the solution and test it against the agreed requirements.
              Additional features are quoted separately.
            </p>
          </div>
          <div className="p-6 bg-cyan-800/50 rounded-xl">
            <h3 className="font-semibold text-xl">3. Handover</h3>
            <p className="text-gray-200 mt-2">
              Receive your working solution and documentation. No ongoing retainer
              is required.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-20 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          What Would You Like to Improve?
        </h2>
        <p className="text-gray-400 mb-8">
          Whether you need a workflow automated, two systems connected or additional
          development capacity for an agency project, tell me what you want to achieve.
        </p>
        <Link
          to="/contact"
          className="inline-block bg-cyan-400 text-black font-semibold px-8 py-4 rounded-full hover:bg-cyan-300 transition"
        >
          Request a Quote
        </Link>
      </div>
    </div>
  );
}

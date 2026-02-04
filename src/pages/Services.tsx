import { Code, Smartphone, Search, Wrench, Layout, Globe } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Custom Website Development",
      icon: <Globe className="w-10 h-10 text-cyan-400" />,
      description:
        "Tailored websites designed for performance, scalability, and your brand’s unique needs.",
      oldPrice: "£499",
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
      oldPrice: "£699",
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
      oldPrice: "£2000",
      price: "From £1700",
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
      oldPrice: "£50/mo",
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
      oldPrice: "£250",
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
      oldPrice: "£200",
      price: "From £100",
      features: [
        "Keyword research",
        "Meta & schema optimisation",
        "Technical SEO audits",
        "Speed improvements",
      ],
    },
  ];

  return (
    <div className="bg-black text-white py-55 px-6 md:px-20">
      <h1 className="text-5xl font-extrabold text-center mb-16">
        Our Services{" "}
        <span className="text-cyan-400 text-2xl block mt-2">
          🔥 Limited Time Sale – Don’t Miss Out!
        </span>
      </h1>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-cyan-400 transition-all group relative"
          >
            {/* Sale Badge */}
            <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              SALE
            </div>

            <div className="mb-6">{service.icon}</div>
            <h2 className="text-2xl font-bold mb-1 group-hover:text-cyan-400 transition">
              {service.title}
            </h2>
            <p className="text-gray-400 mb-2">{service.description}</p>

            <div className="mb-6">
              <p className="text-gray-500 line-through">{service.oldPrice}</p>
              <p className="text-cyan-400 font-semibold">{service.price}</p>
            </div>

            <ul className="space-y-2 text-gray-400">
              {service.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-cyan-400">•</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Did You Know Section */}
      <section className="bg-cyan-900 py-16 px-6 md:px-20 text-white rounded-2xl shadow-lg max-w-7xl mx-auto my-20">
        <h2 className="text-4xl font-extrabold text-center mb-12">
          💡 Did You Know?
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 text-center">
          <div className="p-6 bg-cyan-800/50 rounded-xl hover:shadow-lg transition">
            <p className="font-semibold text-lg">
              75% of users judge a business’s credibility based on its website
              design.
            </p>
            <p className="text-gray-200 mt-2">
              A sleek, professional website instantly builds trust.
            </p>
          </div>
          <div className="p-6 bg-cyan-800/50 rounded-xl hover:shadow-lg transition">
            <p className="font-semibold text-lg">
              57% of people won’t recommend a business with a poorly designed
              mobile site.
            </p>
            <p className="text-gray-200 mt-2">
              Mobile-first is not optional anymore!
            </p>
          </div>
          <div className="p-6 bg-cyan-800/50 rounded-xl hover:shadow-lg transition">
            <p className="font-semibold text-lg">
              38% of users will stop engaging with unattractive websites.
            </p>
            <p className="text-gray-200 mt-2">
              First impressions really do matter.
            </p>
          </div>
          <div className="p-6 bg-cyan-800/50 rounded-xl hover:shadow-lg transition">
            <p className="font-semibold text-lg">
              A 1-second delay in page load can reduce conversions by up to 7%.
            </p>
            <p className="text-gray-200 mt-2">
              Fast websites = happy visitors = more clients.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <div className="mt-20 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Start Your Project?
        </h2>
        <p className="text-gray-400 mb-8">
          Whether you need a stunning website, a custom app, or ongoing support,
          I offer affordable packages to help your business grow.
        </p>
        <a
          href="/contact"
          className="inline-block bg-cyan-400 text-black font-semibold px-8 py-4 rounded-full hover:bg-cyan-300 transition"
        >
          Get Your Free Quote
        </a>
      </div>
    </div>
  );
}

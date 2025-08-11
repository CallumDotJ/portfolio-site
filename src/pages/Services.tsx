import PriceBox from "../components/PriceBox";
import ProjectExample from "../components/ProjectExample";

const websitePackage = {
  packageName: "Starter Website",
  price: "399",
  description:
    "Perfect for small businesses and personal projects, this package offers a sleek and functional web presence.",
  packageItems: [
    "Modern, responsive design",
    "Up to 4 custom pages (e.g. Home, About, Services, Contact)",
    "Mobile-friendly layout",
    "Basic SEO setup",
    "Contact form integration",
    "Smooth scroll and transitions",
    "Deployed to your domain",
  ],
};

const proWebPackage = {
  packageName: "Pro Website",
  price: "549",
  description:
    "For growing businesses needing a robust, feature-rich website with advanced customization and analytics.",
  packageItems: [
    "Custom high-end design with branding",
    "Up to 8 pages with content",
    "Advanced animations and scroll effects",
    "Blog or CMS integration",
    "Live chat or chatbot setup",
    "Google Analytics integration",
    "Optimised for speed and SEO",
  ],
};

const appPackage = {
  packageName: "Mobile Application",
  price: "899",
  description:
    "Build your brand’s presence on iOS and Android with custom-designed, high-performance mobile applications.",
  packageItems: [
    "Cross-platform (iOS & Android)",
    "Custom UI/UX design for mobile",
    "User authentication (login/signup)",
    "Push notifications",
    "API/database integration",
    "Offline mode where needed",
    "Deployed to App Store & Google Play",
  ],
};

export default function Services() {
  return (
    <div className="bg-black text-white py-20 px-6 md:px-28 min-h-screen">
      <h1 className="text-5xl font-extrabold mb-16 max-w-5xl mx-auto text-left">
        Explore Our Packages
      </h1>

      <div className="space-y-32 max-w-7xl mx-auto">
        {/* Starter Website */}
        <section className="flex flex-col md:flex-row items-center md:items-start gap-16">
          <div className="flex-1 max-w-xl">
            <h2 className="text-3xl font-bold mb-3">
              {websitePackage.packageName}
            </h2>
            <p className="text-cyan-400 mb-5">{websitePackage.description}</p>
            <PriceBox
              packageItems={websitePackage.packageItems}
              packageName=""
              price={websitePackage.price}
              className="!p-0 bg-transparent border-0 shadow-none"
            />
          </div>
          <div className="flex-1 max-w-xl">
            <ProjectExample />
          </div>
        </section>

        {/* Pro Website */}
        <section className="flex flex-col md:flex-row-reverse items-center md:items-start gap-16">
          <div className="flex-1 max-w-xl">
            <h2 className="text-3xl font-bold mb-3">
              {proWebPackage.packageName}
            </h2>
            <p className="text-cyan-400 mb-5">{proWebPackage.description}</p>
            <PriceBox
              packageItems={proWebPackage.packageItems}
              packageName=""
              price={proWebPackage.price}
              className="!p-0 bg-transparent border-0 shadow-none"
            />
          </div>
          <div className="flex-1 max-w-xl">
            <ProjectExample />
          </div>
        </section>

        {/* Mobile Application */}
        <section className="flex flex-col md:flex-row items-center md:items-start gap-16">
          <div className="flex-1 max-w-xl">
            <h2 className="text-3xl font-bold mb-3">
              {appPackage.packageName}
            </h2>
            <p className="text-cyan-400 mb-5">{appPackage.description}</p>
            <PriceBox
              packageItems={appPackage.packageItems}
              packageName=""
              price={appPackage.price}
              className="!p-0 bg-transparent border-0 shadow-none"
            />
          </div>
          <div className="flex-1 max-w-xl">
            <ProjectExample />
          </div>
        </section>
      </div>
    </div>
  );
}

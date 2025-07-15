import PriceBox from "../components/PriceBox";
import ProjectExample from "../components/ProjectExample";

const websitePackage = {
  packageName: "Starter Website",
  price: "399",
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
    <>
      {/* Top Margin Div */}
      <div className="py-20 px-5 bg-gradient-to-b from-gray-200 to-gray-500">
        <div className="flex flex-col justify-center items-center space-y-15">
          <div className="flex flex-col sm:flex-row justify-evenly items-center space-x-30">
            <PriceBox
              packageItems={websitePackage.packageItems}
              packageName={websitePackage.packageName}
              price={websitePackage.price}
            ></PriceBox>
            <ProjectExample></ProjectExample>
          </div>
          <div className="flex flex-col sm:flex-row justify-evenly items-center space-x-30">
            <ProjectExample></ProjectExample>
            <PriceBox
              packageItems={proWebPackage.packageItems}
              packageName={proWebPackage.packageName}
              price={proWebPackage.price}
            ></PriceBox>
          </div>
          <div className="flex flex-col sm:flex-row justify-evenly items-center space-x-30">
            <PriceBox
              packageItems={appPackage.packageItems}
              packageName={appPackage.packageName}
              price={appPackage.price}
            ></PriceBox>
            <ProjectExample></ProjectExample>
          </div>
        </div>
      </div>
    </>
  );
}

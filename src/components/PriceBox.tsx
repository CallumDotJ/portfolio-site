// In PriceBox.tsx or wherever it is defined:
type PriceBoxProps = {
  packageName: string;
  price: string;
  packageItems: string[];
  className?: string; // add this
};

export default function PriceBox({
  packageName,
  price,
  packageItems,
  className,
}: PriceBoxProps) {
  return (
    <div
      className={`bg-gray-900 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition ${className}`}
    >
      {/* your existing content */}
      <h4 className="text-xl font-bold mb-2 text-white">{packageName}</h4>
      <p className="text-gray-400 text-sm mb-4">${price}</p>
      <ul className="list-disc list-inside text-gray-400 space-y-1">
        {packageItems.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

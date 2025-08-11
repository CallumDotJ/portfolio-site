import { motion } from "framer-motion";

type CardProps = {
  title: string;
  bullets: string[];
};

export default function Card({ title, bullets }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="bg-gray-900 border border-cyan-500/30 rounded-xl shadow-lg overflow-hidden text-left w-full h-full hover:border-cyan-400 hover:shadow-cyan-500/20 transition"
    >
      <div className="flex flex-col md:flex-row items-center md:items-start h-full">
        <div className="p-6 flex-1">
          <h3 className="text-2xl font-bold mb-6 text-white">{title}</h3>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            {bullets.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </div>
        <div className="w-full md:w-1/2">
          <img
            src="/code.jpg"
            alt="Visual"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </motion.div>
  );
}

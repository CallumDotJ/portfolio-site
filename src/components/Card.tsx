import { motion } from "framer-motion";

type CardProps = {
  title: string;
  bullets: string[];
};

function Card(props: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
      <div className="bg-gray-300 rounded-lg shadow-md overflow-hidden text-left max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start">
          {/* Text Section */}
          <div className="p-6 flex-1">
            <h3 className="text-2xl font-bold mb-14 text-black">
              {props.title}
            </h3>
            <ul className="list-disc pl-5 space-y-3 text-gray-700 ">
              {props.bullets.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>

          {/* Image Section */}
          <div className="w-full md:w-1/2">
            <img
              src="code.jpg"
              alt="Visual"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Card;

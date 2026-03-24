import { motion } from "framer-motion";

export default function FloatingHearts() {

  const hearts = new Array(10).fill(0);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">

      {hearts.map((_, i) => (

        <motion.div
          key={i}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: -200, opacity: 1 }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay: i * 0.4
          }}
          style={{ left: `${Math.random() * 100}%` }}
          className="absolute text-pink-400 text-2xl"
        >
          ❤️
        </motion.div>

      ))}

    </div>
  );
}
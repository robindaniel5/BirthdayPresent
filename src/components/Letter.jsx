import { motion } from "framer-motion";

export const PERSONAL_LETTER = `
Heyy,

Happy Birthday! 🎉

Write your letter here...


`;

export default function Letter({ reset }) {

  return (

    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-white p-10 rounded-2xl shadow-xl max-w-xl text-center flex flex-col items-center"
    >

      <h1 className="text-3xl font-bold mb-6 text-pink-500">
        Happy Birthday ❤️
      </h1>

      <p className="whitespace-pre-line leading-relaxed text-gray-700">
        {PERSONAL_LETTER}
      </p>

      <div className="mt-6 text-2xl animate-pulse">
        ❤️
      </div>

      <button
        onClick={reset}
        className="mt-8 bg-pink-500 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:bg-pink-600 transition-colors"
      >
        Watch it again ❤️
      </button>

    </motion.div>

  );
}
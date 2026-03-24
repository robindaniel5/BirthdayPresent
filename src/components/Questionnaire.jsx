
import { useState } from "react";
import { motion } from "framer-motion";
import FloatingHearts from "./FloatingHearts";

export default function Questionnaire({ next }) {

  const [pos, setPos] = useState({ x: 0, y: 0 })

  const moveNo = () => {
    setPos({
      x: Math.random() * 200 - 100,
      y: Math.random() * 200 - 100
    })
  }

  return (
    <div className="relative w-full flex justify-center items-center">

      <FloatingHearts />

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="bg-white p-10 rounded-2xl shadow-xl text-center space-y-6 z-10">

        <h1 className="text-2xl font-bold">
          Hey! Do you wanna see what I made for you ??
        </h1>

        <div className="flex gap-6 justify-center">

          <button
            onClick={next}
            className="px-6 py-2 bg-pink-500 text-white rounded-xl">
            Yes!
          </button>

          <motion.button
            animate={{ x: pos.x, y: pos.y }}
            onMouseEnter={moveNo}
            className="px-6 py-2 bg-gray-300 rounded-xl">
            No
          </motion.button>

        </div>
      </motion.div>
    </div>
  )
}

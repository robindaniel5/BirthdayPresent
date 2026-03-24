
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const messages = [
    "But first Let me wish you a Very Happy Birthday",
    "Your smile is my favorite thing in the world...",
    "So here is a little something for you...",
    "But but but...let's cut your birthday cake first 👀"
]

export default function Messages({ next }) {

    const [index, setIndex] = useState(0)

    const nextMsg = () => {
        if (index < messages.length - 1) {
            setIndex(index + 1)
        } else {
            next()
        }
    }

    return (
        <div className="text-center space-y-10">

            <AnimatePresence mode="wait">
                <motion.h1
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -40 }}
                    className="text-4xl font-bold max-w-xl"
                >
                    {messages[index]}
                </motion.h1>
            </AnimatePresence>

            <button
                onClick={nextMsg}
                className="bg-pink-500 text-white px-6 py-3 rounded-xl"
            >
                Next
            </button>

        </div>
    )
}

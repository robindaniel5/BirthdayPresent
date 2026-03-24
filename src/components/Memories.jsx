import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const memories = [
    {
        type: "image",
        src: "images/image1.png",
        caption: "Write you own caption/message here..❤️"
    },
    {
        type: "image",
        src: "images/image2.jpg",
        caption: "Write you own caption/message here..❤️"
    },
    {
        type: "image",
        src: "images/image3.png",
        caption: "Write you own caption/message here..❤️"
    },
    {
        type: "image",
        src: "images/image4.jpg",
        caption: "Write you own caption/message here..❤️"
    },
    {
        type: "video",
        src: "vid/Video.mp4",
        caption: "Write you own caption/message here..❤️"
    }
];

export default function Memories({ next }) {

    const [index, setIndex] = useState(0);

    const nextMemory = () => {
        if (index < memories.length - 1) {
            setIndex(index + 1)
        } else {
            next()
        }
    }
    const item = memories[index];

    return (
        <div className="flex flex-col items-center gap-8 text-center">

            <AnimatePresence mode="wait">

                <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-white p-6 rounded-2xl shadow-xl w-[420px] flex flex-col items-center text-center"
                >


                    {item.type === "image" && (
                        <img
                            src={item.src}
                            className="rounded-xl max-h-[420px] object-cover mx-auto"
                        />
                    )}

                    {item.type === "video" && (
                        <video
                            controls
                            className="rounded-xl max-h-[400px]"
                        >
                            <source src={item.src} type="video/mp4" />
                        </video>
                    )}

                    <p className="mt-4 text-lg font-medium text-center px-4">
                        {item.caption}
                    </p>

                </motion.div>

            </AnimatePresence>

            <button
                onClick={nextMemory}
                className="bg-pink-500 text-white px-6 py-3 rounded-xl"
            >
                Next Memory
            </button>

        </div>
    )
}
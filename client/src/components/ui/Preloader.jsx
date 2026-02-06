import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Preloader = ({ onFinish }) => {
    const [textIndex, setTextIndex] = useState(0);
    const texts = ["Hello", "Welcome", "To My", "World"];

    useEffect(() => {
        const timer = setInterval(() => {
            setTextIndex((prev) => {
                if (prev === texts.length - 1) {
                    clearInterval(timer);
                    setTimeout(onFinish, 1000); // Wait a bit after last text before finishing
                    return prev;
                }
                return prev + 1;
            });
        }, 800);

        return () => clearInterval(timer);
    }, [onFinish, texts.length]);

    return (
        <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-dark"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
        >
            <motion.div
                key={textIndex}
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="font-heading text-4xl md:text-6xl text-white font-bold tracking-widest uppercase"
            >
                {texts[textIndex]}
            </motion.div>
        </motion.div>
    );
};

export default Preloader;

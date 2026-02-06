import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { DATA } from "../../data/constants";


const ExperienceCard = ({ item, index }) => {
    const ref = useRef(null);
    const isLeft = index % 2 === 0;

    return (
        <div ref={ref} className={`relative flex items-center justify-between md:justify-normal w-full ${isLeft ? "md:flex-row-reverse" : "md:flex-row"}`}>

            {/* CARD */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: "circOut" } }}
                viewport={{ margin: "-10% 0px -10% 0px" }}
                className="w-full md:w-[45%] group"
            >
                <div className="p-1 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 transition-all duration-500 group-hover:border-accent/50 group-hover:shadow-[0_0_40px_-10px_rgba(139,92,246,0.3)]">
                    <div className="p-6 md:p-8 bg-dest-dark/90 rounded-xl backdrop-blur-xl h-full">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-2xl font-heading font-bold text-white">{item.role}</h3>
                            <span className="text-xs font-mono py-1 px-3 rounded-full bg-accent/20 text-accent">{item.period}</span>
                        </div>
                        <p className="text-text-secondary text-sm md:text-base leading-relaxed">{item.description}</p>
                        <div className="mt-4 text-base text-accent font-bold tracking-wide uppercase">{item.company}</div>
                    </div>
                </div>
            </motion.div>

            {/* NODE - EXPLODE ANIMATION */}
            <div className="absolute left-0 md:left-1/2 -translate-x-[5px] md:-translate-x-1/2 w-3 h-3 md:w-4 md:h-4 z-10 flex items-center justify-center">

                {/* 1. Base Circle (Always visible but dim) */}
                <div className="absolute w-full h-full rounded-full bg-bg-dark border border-white/20" />

                {/* 2. Exploding Core (Triggers when center hit) */}
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ margin: "-50% 0px -50% 0px" }} // Triggers EXACTLY at center
                    transition={{ duration: 0.2, type: "spring" }}
                    className="absolute w-full h-full rounded-full bg-accent shadow-[0_0_15px_2px_rgba(139,92,246,0.8)] z-10"
                />

                {/* 3. Shockwave Ring 1 */}
                <motion.div
                    initial={{ scale: 1, opacity: 0 }}
                    whileInView={{ scale: 3, opacity: [0, 0.5, 0] }}
                    viewport={{ margin: "-50% 0px -50% 0px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute w-full h-full rounded-full border-2 border-accent"
                />
                {/* 4. Shockwave Ring 2 (Delayed) */}
                <motion.div
                    initial={{ scale: 1, opacity: 0 }}
                    whileInView={{ scale: 5, opacity: [0, 0.3, 0] }}
                    viewport={{ margin: "-50% 0px -50% 0px" }}
                    transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
                    className="absolute w-full h-full rounded-full border border-accent/50"
                />
            </div>

            <div className="hidden md:block w-[45%]" />
        </div>
    )
}

const FinalExperience = () => {
    const containerRef = useRef(null);
    const timelineRef = useRef(null);

    // Track scroll of the TIMELINE container specifically
    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ["start center", "end center"] // Path starts drawing when timeline hits center
    });

    const pathLength = useSpring(scrollYProgress, { stiffness: 200, damping: 20 });

    return (
        <section ref={containerRef} id="experience" className="bg-bg-dark py-32 relative overflow-hidden">

            {/* TITLE */}
            <div className="container mx-auto px-6 mb-24 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-sm font-bold tracking-[0.2em] text-accent uppercase mb-4"
                >
                    Career Path
                </motion.h2>
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-6xl font-heading font-bold text-white"
                >
                    Experience
                </motion.h1>
            </div>

            <div className="container mx-auto px-6 relative">
                <div ref={timelineRef} className="relative max-w-4xl mx-auto flex flex-col gap-24 pl-8 md:pl-0">

                    {/* CSS-BASED GLOWING PATH (No Glitches) */}
                    <div className="absolute left-[3px] md:left-1/2 -top-10 bottom-0 w-1 md:-translate-x-1/2 bg-white/5">
                        <motion.div
                            style={{ scaleY: scrollYProgress, originY: 0 }}
                            className="w-full h-full bg-gradient-to-b from-purple-500 via-blue-500 to-purple-500"
                        />
                    </div>

                    {DATA.experience.map((item, index) => (
                        <ExperienceCard key={item.id} item={item} index={index} />
                    ))}

                </div>
            </div>
        </section>
    )
}

export default FinalExperience;

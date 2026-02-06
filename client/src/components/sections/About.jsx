import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Code2, Rocket, Layers } from "lucide-react";

// Tech Stack Icons (SVGs or Lucide)
const TechIcon = ({ name }) => (
    <motion.div
        whileHover={{ scale: 1.1, backgroundColor: "rgba(139, 92, 246, 0.1)" }}
        transition={{ duration: 0.1 }}
        className="flex flex-col items-center justify-center p-4 bg-white/5 rounded-lg border border-white/5 cursor-pointer transition-colors group"
    >
        <div className="text-text-secondary group-hover:text-accent transition-colors">
            <div className="w-2 h-2 rounded-full bg-current mb-2" />
        </div>
        <span className="text-xs text-text-secondary group-hover:text-white transition-colors">{name}</span>
    </motion.div>
);

const About = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Add spring physics to scroll for that "delay" / smooth feel
    const smoothProgress = useSpring(scrollYProgress, { mass: 0.1, stiffness: 100, damping: 20 });

    // Helper for cinematic card transitions
    const useCardTransforms = (progress, range) => {
        const [start, enter, exit, end] = range;

        // Opacity: Fade in -> Stay -> Fade out
        const opacity = useTransform(progress, [start, enter, exit, end], [0, 1, 1, 0]);

        // Scale: Zoom in slightly from back -> Scale up while fading out
        const scale = useTransform(progress, [start, enter, exit, end], [0.8, 1, 1, 1.1]);

        // Blur: Clear focus in middle
        const filter = useTransform(progress, [start, enter, exit, end], ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]);

        // Event control
        const pointerEvents = useTransform(progress, (val) => val >= enter && val <= exit ? "auto" : "none");

        return { opacity, scale, filter, pointerEvents };
    };

    const card1 = useCardTransforms(smoothProgress, [0, 0.1, 0.25, 0.35]);
    const card2 = useCardTransforms(smoothProgress, [0.35, 0.45, 0.6, 0.7]);
    const card3 = useCardTransforms(smoothProgress, [0.7, 0.8, 0.95, 1]); // Stays visible until end

    return (
        <section ref={containerRef} id="about" className="relative h-[300vh] bg-bg-dark">
            <div className="sticky top-0 h-screen overflow-hidden">
                <div className="container mx-auto px-6 h-full">
                    <div className="lg:grid lg:grid-cols-12 gap-12 h-full items-center">

                        {/* LEFT COLUMN - STICKY ANCHOR */}
                        <div className="lg:col-span-4 max-lg:absolute max-lg:top-10 max-lg:left-6 max-lg:z-10">
                            <div>
                                <h2 className="text-sm font-bold tracking-[0.2em] text-accent uppercase mb-4">
                                    About Me
                                </h2>
                                <h1 className="text-5xl md:text-7xl font-heading font-bold text-white leading-tight mb-6">
                                    RIYAZ <br /> MOMIN
                                </h1>
                                <p className="text-text-secondary text-lg leading-relaxed max-w-sm backdrop-blur-md max-lg:bg-bg-dark/50">
                                    Merging creative vision with technical precision to build digital masterpieces.
                                </p>
                            </div>
                        </div>

                        {/* RIGHT COLUMN - PINNED CARD SWITCHER */}
                        <div className="lg:col-span-8 lg:pl-12 relative h-full flex items-center justify-center">

                            {/* CARD 1: THE CODER */}
                            <motion.div
                                style={card1}
                                className="absolute inset-0 flex items-center justify-center"
                            >
                                <div className="w-full max-w-2xl p-8 md:p-12 rounded-2xl bg-[#0a0a0a] border border-white/10 backdrop-blur-xl transition-all duration-300 shadow-2xl shadow-black/50 hover:shadow-accent/40 hover:border-accent/30 group">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="p-3 rounded-full bg-accent/20 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                                            <Code2 size={24} />
                                        </div>
                                        <h3 className="text-2xl font-heading font-bold text-white group-hover:text-accent transition-colors">Data Science & ML Enthusiast</h3>
                                    </div>
                                    <p className="text-text-secondary text-lg leading-relaxed">
                                        Aspiring Data Scientist with hands-on experience in machine learning, computer vision, and data analysis. Strong foundation in Python, with real-world projects including facial recognition and LLM-powered applications.
                                    </p>
                                </div>
                            </motion.div>

                            {/* CARD 2: THE FOUNDER */}
                            <motion.div
                                style={card2}
                                className="absolute inset-0 flex items-center justify-center"
                            >
                                <div className="w-full max-w-2xl p-8 md:p-12 rounded-2xl bg-[#0a0a0a] border border-white/10 backdrop-blur-xl transition-all duration-300 shadow-2xl shadow-black/50 hover:shadow-accent/40 hover:border-accent/30 group">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="p-3 rounded-full bg-accent/20 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                                            <Rocket size={24} />
                                        </div>
                                        <h3 className="text-2xl font-heading font-bold text-white group-hover:text-accent transition-colors">Web Developer (PHP & Custom)</h3>
                                    </div>
                                    <p className="text-text-secondary text-lg leading-relaxed mb-4">
                                        Specializing in PHP and custom web development with over 25 successful real-world client projects. I build tailored, high-performance web solutions that drive business growth.
                                    </p>
                                    <a href="#projects" className="text-accent hover:text-white transition-colors text-sm font-semibold uppercase tracking-wider">
                                        View Projects &rarr;
                                    </a>
                                </div>
                            </motion.div>

                            {/* CARD 3: THE STACK */}
                            <motion.div
                                style={card3}
                                className="absolute inset-0 flex items-center justify-center"
                            >
                                <div className="w-full max-w-2xl p-8 md:p-12 rounded-2xl bg-[#0a0a0a] border border-white/10 backdrop-blur-xl transition-all duration-300 shadow-2xl shadow-black/50 hover:shadow-accent/40 hover:border-accent/30 group">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="p-3 rounded-full bg-accent/20 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                                            <Layers size={24} />
                                        </div>
                                        <h3 className="text-2xl font-heading font-bold text-white group-hover:text-accent transition-colors">The Stack</h3>
                                    </div>
                                    <p className="text-text-secondary mb-6">
                                        My toolkit for intelligent data analysis and modern web development.
                                    </p>
                                    <div className="grid grid-cols-4 gap-4">
                                        {["Python", "Streamlit", "TensorFlow", "OpenCV", "Pandas", "NumPy", "PHP", "React"].map(tech => (
                                            <TechIcon key={tech} name={tech} />
                                        ))}
                                    </div>
                                </div>
                            </motion.div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "./Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Preloader from "./ui/Preloader";

const Home = () => {
    const [loading, setLoading] = useState(true);

    return (
        <main className="bg-bg-dark min-h-screen">
            <AnimatePresence mode="wait">
                {loading && <Preloader onFinish={() => setLoading(false)} key="preloader" />}
            </AnimatePresence>

            {!loading && (
                <>
                    <Navbar />
                    <Hero />
                    <About />
                    <Experience />
                    <Projects />
                    <Contact />

                    <footer className="py-8 text-center text-text-secondary text-sm border-t border-white/5">
                        &copy; {new Date().getFullYear()} RIYAZ. All Rights Reserved.
                    </footer>
                </>
            )}
        </main>
    );
};

export default Home;

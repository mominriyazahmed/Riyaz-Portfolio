import { useState, useEffect } from "react";
import { DATA } from "../data/constants";
import { Menu, X } from "lucide-react";

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);

        // Active Section Observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        }, { threshold: 0.6 });

        const sections = document.querySelectorAll("section[id]");
        sections.forEach(section => observer.observe(section));

        return () => {
            window.removeEventListener("scroll", handleScroll);
            sections.forEach(section => observer.unobserve(section));
        };
    }, []);

    return (
        <nav
            className={`fixed top-0 z-50 w-full transition-all duration-300 ${isScrolled ? "bg-bg-dark/80 backdrop-blur-lg py-4 shadow-lg" : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto flex items-center justify-between px-6">
                <a href="#" className="font-heading text-2xl font-bold text-white tracking-wider">
                    {DATA.name}
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">
                    {DATA.nav.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className={`text-sm font-medium transition-colors hover:text-accent ${activeSection === item.href.substring(1)
                                    ? "text-accent"
                                    : "text-text-secondary"
                                }`}
                        >
                            {item.label}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        className="rounded-full border border-accent bg-accent/10 px-6 py-2 text-sm font-semibold text-accent transition-all hover:bg-accent hover:text-white"
                    >
                        Hire Me
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-text-secondary hover:text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 w-full bg-bg-dark border-b border-white/10 p-6 md:hidden flex flex-col space-y-4">
                    {DATA.nav.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-text-secondary hover:text-accent block"
                        >
                            {item.label}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;

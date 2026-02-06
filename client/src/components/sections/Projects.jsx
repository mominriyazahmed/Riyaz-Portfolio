import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        id: 1,
        title: "Restart Digital Services",
        category: "Wordpress / Php",
        img: "/images/Restart_Digital_Service.png",
        link: "https://restartdigitalservices.com/"
    },
    {
        id: 2,
        title: "Ammoha",
        category: "Shopify / Payment Integration",
        img: "/images/Ammoha.png",
        link: "https://ammoha.com/"
    },
    {
        id: 3,
        title: "Banna and Baisa",
        category: "Wordpress / Custome",
        img: "/images/Banna_and_Baisa.png",
        link: "https://bannaandbaisa.com/"
    },
    {
        id: 4,
        title: "First Step Realty Solution",
        category: "Php / Custom theme",
        img: "/images/First_step_realty_solution.png",
        link: "https://firstysteprealtysolution.com/"
    },
    {
        id: 5,
        title: "Bharat Fertilizer",
        category: "Web Tech / Php",
        img: "/images/Bharat_fertilizer.png",
        link: "https://bharatfertilizer.co/"
    },
    {
        id: 6,
        title: "LittleGreat",
        category: "elementor / theme custumize",
        img: "/images/Liitlegret.png",
        link: "https://littlegreat.in/"
    },
    {
        id: 7,
        title: "SafSutra",
        category: "Theme Development / Php",
        img: "/images/SafSutra.png",
        link: "https://safsutra.co.in/"
    },
    {
        id: 8,
        title: "Arys",
        category: "Custom Php / Donation",
        img: "/images/Arys.png",
        link: "https://arys.co.in/"
    }
];

const Projects = () => {
    const containerRef = useRef(null);
    const trackRef = useRef(null);

    useGSAP(() => {
        const track = trackRef.current;

        // Calculate total scroll distance: (cards * cardWidth) - viewportWidth
        // But a simpler way for 100% width cards is (totalWidth - viewportWidth)

        // However, user requested: x: -100% * (cards - 1)
        // This assumes specific card sizing. Let's assume effectively full screen or large cards.

        const totalScroll = track.scrollWidth - window.innerWidth;

        gsap.to(track, {
            x: () => -(track.scrollWidth - window.innerWidth),
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "+=3000", // 300vh scroll distance
                pin: true,
                scrub: 1,
                // snap: 1 / (projects.length - 1), // Optional: snap to slides
                invalidateOnRefresh: true,
            }
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} id="projects" className="relative bg-bg-dark overflow-hidden">

            {/* SECTION HEADER (ABSOLUTE SO IT STAYS PINNED VISUALLY) */}
            <div className="absolute top-12 left-6 md:left-12 z-10 mix-blend-difference pointer-events-none">
                <h2 className="text-sm font-bold tracking-[0.2em] text-accent uppercase mb-2">Selected Works</h2>
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-white">Projects</h1>
            </div>

            {/* HORIZONTAL TRACK */}
            {/* 
         We make the wrapper height 100vh because it will be pinned. 
         The internal track is flex with huge width.
      */}
            <div className="h-screen flex items-end pb-32 md:pb-0 md:items-center">
                <div ref={trackRef} className="flex gap-12 px-12 md:px-32 w-fit">

                    {projects.map((project) => (
                        <div key={project.id} className="relative group shrink-0 w-[70vw] md:w-[45vw] h-[45vh] md:h-[50vh]">

                            {/* CARD LINK AREA */}
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="block w-full h-full cursor-none md:cursor-pointer">

                                {/* IMAGE CONTAINER */}
                                <div className="w-full h-full overflow-hidden rounded-2xl border border-white/10 relative">
                                    {/* Hover Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
                                    <img
                                        src={project.img}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    />
                                </div>

                                {/* CONTENT OVERLAY / BOTTOM */}
                                <div className="absolute -bottom-24 left-0 group-hover:bottom-8 group-hover:left-8 transition-all duration-500 ease-out z-20 pointer-events-none">
                                    <h3 className="text-3xl md:text-4xl font-heading font-bold text-white leading-none mb-3 drop-shadow-lg">
                                        {project.title}
                                    </h3>
                                    <div className="flex flex-wrap items-center gap-2">
                                        {project.category.split(" / ").map((tag) => (
                                            <span key={tag} className="px-3 py-1 text-xs font-mono font-medium text-white bg-zinc-900/80 border border-accent/50 rounded-full backdrop-blur-md">
                                                {tag}
                                            </span>
                                        ))}
                                        <div className="bg-white/10 p-2 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 ml-2">
                                            <ArrowUpRight className="text-white w-5 h-5" />
                                        </div>
                                    </div>
                                </div>

                            </a>

                        </div>
                    ))}

                </div>
            </div>

        </section>
    );
};

export default Projects;

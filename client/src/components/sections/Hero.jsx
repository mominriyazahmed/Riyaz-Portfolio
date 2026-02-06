import { useEffect, useRef } from "react";
import Matter from "matter-js";
import { Github, Linkedin, Instagram } from "lucide-react";
import { DATA } from "../../data/constants";

const Hero = () => {
    const sceneRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        // Module aliases
        const Engine = Matter.Engine,
            Render = Matter.Render,
            World = Matter.World,
            Bodies = Matter.Bodies,
            Body = Matter.Body,
            Vector = Matter.Vector,
            Mouse = Matter.Mouse,
            MouseConstraint = Matter.MouseConstraint,
            Runner = Matter.Runner,
            Events = Matter.Events,
            Composite = Matter.Composite;

        const engine = Engine.create();
        const world = engine.world;

        engine.world.gravity.y = 0;
        engine.world.gravity.x = 0;

        let width = containerRef.current?.clientWidth || 800;
        let height = containerRef.current?.clientHeight || 600;
        const pixelRatio = window.devicePixelRatio || 1;

        const render = Render.create({
            element: sceneRef.current,
            engine: engine,
            options: {
                width: width,
                height: height,
                pixelRatio: pixelRatio,
                background: "transparent",
                wireframes: false,
                showAngleIndicator: false,
            },
        });

        // --- 1. Boundaries (The Box) ---
        const wallOptions = {
            isStatic: true,
            render: { visible: false },
            restitution: 1.0
        };

        let ground, leftWall, rightWall, ceiling;

        const addWalls = () => {
            const wallThickness = 100;
            // Remove existing walls if any
            const bodies = Composite.allBodies(world);
            const wallsToRemove = bodies.filter(b => b.label === "Wall");
            World.remove(world, wallsToRemove);

            ground = Bodies.rectangle(width / 2, height + wallThickness / 2, width, wallThickness, { ...wallOptions, label: "Wall" });
            ceiling = Bodies.rectangle(width / 2, -wallThickness / 2, width, wallThickness, { ...wallOptions, label: "Wall" });
            leftWall = Bodies.rectangle(-wallThickness / 2, height / 2, wallThickness, height, { ...wallOptions, label: "Wall" });
            rightWall = Bodies.rectangle(width + wallThickness / 2, height / 2, wallThickness, height, { ...wallOptions, label: "Wall" });

            World.add(world, [ground, ceiling, leftWall, rightWall]);
        };
        addWalls();

        // --- 2. Central AI Core (Static) ---
        const centerX = width / 2;
        const centerY = height / 2;

        const aiCore = Bodies.circle(centerX, centerY, 50, {
            isStatic: true,
            label: "AICore",
            render: {
                fillStyle: "#0a0a0a",
                strokeStyle: "#8B5CF6", // Violet Accents
                lineWidth: 4
            }
        });
        World.add(world, aiCore);

        // --- 3. Glass Bubbles (Skills) ---
        const skills = [
            { label: "Python", color: "#3776AB" },
            { label: "TensorFlow", color: "#FF6F00" },
            { label: "OpenCV", color: "#5C3EE8" },
            { label: "Pandas", color: "#150458" },
            { label: "Numpy", color: "#28DD7A" },
            { label: "Matplotlib", color: "#5EEDE1" },
            { label: "Seaborn", color: "#543D67" },
            { label: "CNN", color: "#EEABC6" },
            { label: "Dlib", color: "#5E9A64" },
            { label: "PHP", color: "#777BB4" },
            { label: "React", color: "#61DAFB" },
            { label: "SQL", color: "#CC2927" },
            { label: "Scikit", color: "#F7931E" }
        ];

        const satellites = skills.map((skill) => {
            // Spawn random positions (inside boundaries)
            const x = Math.random() * (width - 100) + 50;
            const y = Math.random() * (height - 100) + 50;

            return Bodies.circle(x, y, 35, {
                restitution: 0.9, // Bouncy
                frictionAir: 0.01, // Low drag
                label: skill.label,
                render: {
                    fillStyle: "transparent", // Glass body
                    strokeStyle: skill.color,
                    lineWidth: 2
                },
                plugin: {
                    skillColor: skill.color // Custom data
                }
            });
        });

        World.add(world, satellites);

        // --- Interaction ---
        const mouse = Mouse.create(render.canvas);
        mouse.pixelRatio = pixelRatio;
        const mouseConstraint = MouseConstraint.create(engine, {
            mouse: mouse,
            constraint: {
                stiffness: 0.2,
                render: { visible: false }
            }
        });
        World.add(world, mouseConstraint);

        mouse.element.removeEventListener("mousewheel", mouse.mousewheel);
        mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel);
        render.canvas.style.touchAction = "none";

        // --- Physics Loop (Forces) ---
        Events.on(engine, "beforeUpdate", () => {
            // 1. Attractor to Core
            satellites.forEach(body => {
                const toCenter = Vector.sub(aiCore.position, body.position);
                const distanceSq = Vector.magnitudeSquared(toCenter);

                // Keep them swarming but not stuck
                if (distanceSq > 2500) {
                    const norm = Vector.normalise(toCenter);
                    const strength = 0.00005 * body.mass; // Gentle pull
                    Body.applyForce(body, body.position, Vector.mult(norm, strength));
                }

                // 2. Mouse Repulsion
                const mousePos = mouse.position;
                const distToMouse = Vector.magnitude(Vector.sub(mousePos, body.position));

                // Only if mouse is inside canvas bounds
                if (distToMouse < 150 &&
                    mousePos.x > 0 && mousePos.x < width &&
                    mousePos.y > 0 && mousePos.y < height) {

                    const repulsion = Vector.mult(Vector.normalise(Vector.sub(body.position, mousePos)), 0.005 * body.mass);
                    Body.applyForce(body, body.position, repulsion);
                }
            });
        });

        // --- Render Loop (Custom Visuals) ---
        Events.on(render, "afterRender", () => {
            const ctx = render.context;

            // Draw AI Core Icon/Glow
            const { x: cx, y: cy } = aiCore.position;
            ctx.save();
            ctx.translate(cx, cy);

            // Core Glow
            const coreGlow = ctx.createRadialGradient(0, 0, 20, 0, 0, 80);
            coreGlow.addColorStop(0, "rgba(139, 92, 246, 0.8)"); // Violet
            coreGlow.addColorStop(1, "rgba(139, 92, 246, 0)");
            ctx.fillStyle = coreGlow;
            ctx.beginPath();
            ctx.arc(0, 0, 80, 0, 2 * Math.PI);
            ctx.fill();

            // Draw "Brain" or Symbol manually since SVG icons are DOM elements
            ctx.strokeStyle = "#FFFFFF";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, 0, 20, 0, 2 * Math.PI); // Simple concentric circle for now
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, 0, 10, 0, 2 * Math.PI);
            ctx.fill();
            ctx.restore();


            // Draw Glass Bubbles Content
            satellites.forEach(body => {
                const { x, y } = body.position;
                const { skillColor } = body.plugin;
                const radius = body.circleRadius;

                ctx.save();
                ctx.translate(x, y);

                // Glass Shine
                const gradient = ctx.createLinearGradient(-radius, -radius, radius, radius);
                gradient.addColorStop(0, "rgba(255,255,255,0.2)");
                gradient.addColorStop(1, "rgba(255,255,255,0.05)");
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(0, 0, radius, 0, 2 * Math.PI);
                ctx.fill();

                // Text
                ctx.fillStyle = "#FFFFFF";
                ctx.font = "600 13px 'Inter', sans-serif";
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.shadowColor = skillColor;
                ctx.shadowBlur = 10;
                ctx.fillText(body.label, 0, 0);

                ctx.restore();
            });
        });

        // Run
        const runner = Runner.create();
        Runner.run(runner, engine);
        Render.run(render);

        // Resize
        const resizeObserver = new ResizeObserver(entries => {
            if (!entries.length) return;
            const entry = entries[0];
            const newWidth = entry.contentRect.width;
            const newHeight = entry.contentRect.height;

            if (newWidth > 0 && newHeight > 0) {
                width = newWidth;
                height = newHeight;
                render.canvas.width = newWidth * pixelRatio;
                render.canvas.height = newHeight * pixelRatio;
                render.canvas.style.width = `${newWidth}px`;
                render.canvas.style.height = `${newHeight}px`;

                // Reposition Center Core
                Body.setPosition(aiCore, { x: newWidth / 2, y: newHeight / 2 });

                // Rebuild walls
                addWalls();
            }
        });

        if (containerRef.current) resizeObserver.observe(containerRef.current);

        return () => {
            resizeObserver.disconnect();
            Render.stop(render);
            Runner.stop(runner);
            World.clear(world);
            Engine.clear(engine);
            if (render.canvas) render.canvas.remove();
        };
    }, []);

    return (
        <section
            id="home"
            className="flex min-h-screen w-full flex-col bg-bg-dark md:flex-row relative overflow-hidden"
        >
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 via-transparent to-blue-900/10 pointer-events-none" />

            {/* --- Left Column: Content --- */}
            <div className="flex w-full flex-col justify-center px-8 md:w-1/2 md:px-20 lg:px-32 z-10 pointer-events-none md:pointer-events-auto">
                <span className="mb-4 text-lg font-medium text-accent">
                    Hello, I'm Riyaz
                </span>

                <h1 className="mb-6 font-heading text-[4rem] font-black leading-tight text-white drop-shadow-2xl">
                    AI & Software Engineer <br />
                    {/* <span className="text-white">
                        Web Developer
                    </span> */}
                </h1>

                <p className="mb-8 max-w-md text-lg text-text-secondary">
                    Building intelligent systems & scalable web solutions
                </p>

                <div className="flex gap-6 pointer-events-auto">
                    {/* Social Icon Map */}
                    {[
                        { icon: Linkedin, url: DATA.socials.linkedin },
                        { icon: Github, url: DATA.socials.github },
                        { icon: Instagram, url: DATA.socials.instagram }
                    ].map((social, index) => (
                        <a
                            key={index}
                            href={social.url.startsWith("http") ? social.url : `https://${social.url}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transform transition-all duration-300 text-text-secondary hover:scale-125 hover:text-accent hover:drop-shadow-[0_0_15px_rgba(139,92,246,0.6)]"
                        >
                            <social.icon className="h-8 w-8 transition-colors" />
                        </a>
                    ))}
                </div>
            </div>

            {/* --- Right Column: Physics World --- */}
            <div
                ref={containerRef}
                className="relative w-full min-h-[50vh] md:h-auto md:w-1/2 overflow-hidden z-0"
            >
                <div ref={sceneRef} className="absolute inset-0 h-full w-full" />

                {/* Floating Hint */}
                <div className="bottom-10 left-1/2 -translate-x-1/2 text-white/30 text-xs tracking-widest uppercase md:hidden">
                    Interaction Enabled
                </div>
            </div>
        </section>
    );
};

export default Hero;

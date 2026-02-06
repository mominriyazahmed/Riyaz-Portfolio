import { useState } from "react";
import { MoveRight, Github, Linkedin, Twitter, Instagram } from "lucide-react";
import { motion } from "framer-motion";
import { DATA } from "../../data/constants";

const services = ["Web Development", "UI/UX Design", "Mobile App", "Consulting", "SEO", "Other"];

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
        budget: 5000,
        services: []
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Slider constants
    const min = 1000;
    const max = 20000;
    const percent = ((formData.budget - min) / (max - min)) * 100;

    // Social Icon Map
    const SocialIcons = {
        github: Github,
        linkedin: Linkedin,
        instagram: Instagram
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (data.success) {
                setIsSubmitted(true);
            } else {
                alert(data.message || "Something went wrong.");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Failed to connect to the server. Please ensure the backend is running.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleServiceToggle = (service) => {
        setFormData(prev => ({
            ...prev,
            services: prev.services.includes(service)
                ? prev.services.filter(s => s !== service)
                : [...prev.services, service]
        }));
    };

    const handleBudgetChange = (e) => {
        setFormData({ ...formData, budget: parseInt(e.target.value) });
    };

    return (
        <section id="contact" className="bg-bg-dark py-24 md:py-32 relative overflow-hidden">

            {/* BACKGROUND ELEMENTS */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 md:px-12">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">

                    {/* LEFT SIDE: HEADING & INFO */}
                    <div className="w-full lg:w-5/12 pt-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h4 className="text-accent font-mono text-sm tracking-widest uppercase mb-4">Let's Talk</h4>
                            <h2 className="text-5xl md:text-7xl font-heading font-bold text-white mb-8 leading-tight">
                                Have an <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">Idea?</span>
                            </h2>
                            <p className="text-text-secondary text-lg leading-relaxed mb-12 max-w-md">
                                Ready to launch your next project? I'm currently available for freelance work and open to new long-term opportunities.
                            </p>

                            <div className="space-y-4">
                                <div className="text-white text-xl font-heading font-bold">riyaz@example.com</div>
                                <div className="text-text-secondary">+1 (555) 123-4567</div>
                                <div className="flex gap-4 mt-8">
                                    {Object.entries(DATA.socials).map(([platform, url]) => {
                                        const Icon = SocialIcons[platform];
                                        return (
                                            <a
                                                key={platform}
                                                href={url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-text-secondary hover:text-white hover:border-accent hover:bg-accent/10 transition-all duration-300"
                                            >
                                                {Icon ? <Icon size={20} /> : null}
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* RIGHT SIDE: FORM OR SUCCESS */}
                    <div className="w-full lg:w-7/12">
                        {isSubmitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="w-full h-full min-h-[400px] flex flex-col items-center justify-center p-12 rounded-3xl bg-white/5 border border-white/10 text-center"
                            >
                                <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6">
                                    <svg className="w-10 h-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="text-3xl font-heading font-bold text-white mb-4">Message Sent!</h3>
                                <p className="text-text-secondary max-w-sm mb-8">
                                    Thank you for reaching out. I'll get back to you within 24 hours.
                                </p>
                                <button
                                    onClick={() => {
                                        setIsSubmitted(false);
                                        setFormData({
                                            name: "",
                                            email: "",
                                            message: "",
                                            budget: 5000,
                                            services: []
                                        });
                                    }}
                                    className="px-8 py-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                                >
                                    Send another
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-12">

                                {/* 1. NAME & EMAIL */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                    <FloatingInput
                                        label="Your Name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                    <FloatingInput
                                        label="Your Email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        type="email"
                                        required
                                    />
                                </div>

                                {/* 2. SERVICES SELECTION */}
                                <div className="space-y-4">
                                    <label className="text-text-secondary text-sm font-mono uppercase tracking-widest">I'm interested in...</label>
                                    <div className="flex flex-wrap gap-3">
                                        {services.map(service => (
                                            <button
                                                key={service}
                                                type="button"
                                                onClick={() => handleServiceToggle(service)}
                                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${formData.services.includes(service)
                                                    ? "bg-gradient-to-r from-purple-600 to-blue-600 border-transparent text-white shadow-[0_0_15px_rgba(124,58,237,0.3)]"
                                                    : "bg-transparent border-white/20 text-text-secondary hover:border-white/50 hover:text-white"
                                                    }`}
                                            >
                                                {service}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* 3. BUDGET SLIDER */}
                                <div className="space-y-6">
                                    <div className="flex justify-between items-end">
                                        <label className="text-text-secondary text-sm font-mono uppercase tracking-widest">Project Budget</label>
                                        <span className="text-2xl font-bold text-white">${formData.budget.toLocaleString()}+</span>
                                    </div>

                                    <div className="relative w-full h-2 bg-white/10 rounded-full">
                                        {/* Filled Track */}
                                        <div
                                            className="absolute h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
                                            style={{ width: `${percent}%` }}
                                        />
                                        <input
                                            type="range"
                                            min={min}
                                            max={max}
                                            step="500"
                                            value={formData.budget}
                                            onChange={handleBudgetChange}
                                            className="absolute w-full h-full opacity-0 cursor-pointer z-10"
                                        />
                                        {/* Custom Thumb: Correctly calculated center offset */}
                                        <div
                                            className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-[0_0_15px_rgba(139,92,246,0.5)] border-2 border-purple-500 pointer-events-none transition-all duration-75"
                                            style={{ left: `calc(${percent}% + (${12 - percent * 0.24}px))` }}
                                        />
                                    </div>
                                </div>

                                {/* 4. MESSAGE */}
                                <FloatingInput
                                    label="Tell me about your project"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    multiline
                                    required
                                />

                                {/* SUBMIT BUTTON */}
                                <div className="flex justify-end">
                                    <motion.button
                                        whileHover={formData.name && formData.email && formData.message && !isSubmitting ? { scale: 1.02, boxShadow: "0 0 30px rgba(124, 58, 237, 0.3)" } : {}}
                                        whileTap={formData.name && formData.email && formData.message && !isSubmitting ? { scale: 0.98 } : {}}
                                        disabled={!formData.name || !formData.email || !formData.message || isSubmitting}
                                        type="submit"
                                        className={`px-10 py-4 font-bold text-lg rounded-xl flex items-center gap-3 transition-all duration-300 ${formData.name && formData.email && formData.message && !isSubmitting
                                            ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white cursor-pointer"
                                            : "bg-white/10 text-white/30 cursor-not-allowed"
                                            }`}
                                    >
                                        {isSubmitting ? "Sending..." : "Send Message"}
                                        {!isSubmitting && <MoveRight className="w-5 h-5" />}
                                    </motion.button>
                                </div>

                            </form>
                        )}
                    </div>

                </div>
            </div>
        </section>
    );
};

const FloatingInput = ({ label, value, onChange, type = "text", multiline = false }) => {
    const [focused, setFocused] = useState(false);
    const hasValue = value.length > 0;
    const active = focused || hasValue;

    const InputComp = multiline ? "textarea" : "input";

    return (
        <div className="relative w-full">
            <InputComp
                type={type}
                value={value}
                onChange={onChange}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                rows={multiline ? 4 : undefined}
                className={`w-full bg-transparent border-b-2 py-4 text-white text-lg focus:outline-none transition-colors duration-300 resize-none ${focused ? "border-purple-500" : "border-gray-700"
                    }`}
            />
            <label
                className={`absolute left-0 pointer-events-none transition-all duration-300 ${active
                    ? "-top-4 text-xs text-purple-400 font-bold"
                    : "top-4 text-text-secondary text-lg"
                    }`}
            >
                {label}
            </label>

            {/* Gradient Bottom Border Highlight */}
            <div className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-500 ${focused ? "w-full opacity-100" : "w-0 opacity-0"}`} />
        </div>
    )
}

export default Contact;

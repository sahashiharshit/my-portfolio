import { motion, useAnimationFrame } from "framer-motion";
import {
    SiReact,
    SiTailwindcss,
    SiNodedotjs,
    SiMongodb,
    SiTypescript,
    SiHtml5,
    SiCss3,
    SiJavascript,
    SiExpress,
} from "react-icons/si";
import { useRef } from "react";

export const Skills = () => {
    const icons = [
        { Icon: SiReact, color: "text-sky-400" },
        { Icon: SiTailwindcss, color: "text-cyan-400" },
        { Icon: SiNodedotjs, color: "text-green-500" },
        { Icon: SiMongodb, color: "text-emerald-500" },
        { Icon: SiTypescript, color: "text-blue-500" },
        { Icon: SiHtml5, color: "text-orange-500" },
        { Icon: SiCss3, color: "text-blue-400" },
        { Icon: SiJavascript, color: "text-yellow-400" },
        { Icon: SiExpress, color: "text-gray-300" },
    ];
    const orbitRef = useRef<HTMLDivElement>(null);
    // Smooth rotation using requestAnimationFrame
    useAnimationFrame((t) => {
        if (orbitRef.current) {
            const rotation = (t / 1000) * 10; // adjust speed here
            orbitRef.current.style.transform = `rotate(${rotation}deg)`;
        }
    });

    return (
        <section
            id="skills"
            className="min-h-screen flex flex-col md:flex-row 
            items-center justify-center p-24 md:px-16 gap-32
            "
        >
            <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{opacity:1,y:0}}
            transition={{duration:0.8}}
            className=" text-left md:w-1/2">
                 <h2 className="text-4xl font-bold mb-4">Skills</h2>
                <p className="text-muted-foreground leading-relaxed mb-6 text-2xl md:text-xl">
                    I work primarily with the MERN stack (MongoDB, Express, React, Node) along
                    with TypeScript and Tailwind CSS. I love learning new technologies and
                    experimenting with performance optimization and design patterns.
                </p></motion.div>
            {/* Illustration Area */}
            <div className="relative w-[420px] h-[420px] flex justify-center items-center">

                {/* Background Glow */}
                <div className="absolute inset-0 rounded-full bg-primary/10 blur-3xl z-0" />

                {/* Center Code Block */}
                <motion.div
                    initial={{ y: 10 }}
                    animate={{ y: -10 }}
                    transition={{ repeat: Infinity, repeatType: "reverse", duration: 2 }}
                    className="card rounded-xl shadow-xl w-40 h-28 flex items-center justify-center text-foreground font-mono text-lg z-10"
                >
                    {`<code />`}
                </motion.div>

                {/* Orbiting Icons */}
                <div
                    className="absolute w-full h-full flex justify-center items-center z-20"
                    ref={orbitRef}
                >
                    {icons.map(({ Icon, color }, i) => {
                        const angle = (i / icons.length) * 2 * Math.PI;
                        const radius = 170;
                        const x = Math.cos(angle) * radius;
                        const y = Math.sin(angle) * radius;

                        return (
                            <div
                                key={i}
                                className={`absolute ${color} text-4xl`}
                                style={{
                                    transform: `translate(${x}px, ${y}px) rotate(${-angle}rad)`,
                                }}
                            >
                                <Icon />
                            </div>
                        );
                    })}
                </div>
            </div>


        </section>
    );
}

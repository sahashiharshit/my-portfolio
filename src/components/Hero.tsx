import { motion } from 'framer-motion';
import profile from '../assets/profileimage1.jpg';
export const Hero = () => {

    return (
        <section id="home" className="min-h-screen flex flex-col 
        md:flex-row items-center justify-center gap-32 p-24
         md:px-12 bg-background text-foreground">
            {/* Left Side */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-start text-left">
                <h2 className="text-7xl mb-2 font-bold text-black">Hi,<span className="text-primary">I'm</span></h2>
                <h1 className="bg-linear-to-r from-sky-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent text-7xl "> Harshit Sah</h1>

                <div className="flex gap-4 mt-2">
                    <button className="border bg-blue-300 font-medium text-primary-foreground px-6 py-2 rounded-md hover:bg-primary/80 transition">
                        Got a project?
                    </button>
                    <button className="border border-primary  bg-amber-100 font-bold text-primary px-6 py-2 rounded-md hover:bg-primary/10 transition">
                        My resume
                    </button>
                </div>
            </motion.div>
            {/* Right Side */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative flex items-center justify-center"
            >
                <div className="absolute w-84 h-84  md:w-84 md:h-84  border-8 border-primary/50 blur-sm">

                </div>
                <img
                    src={profile}
                    alt="Profile"
                    className="relative w-84 h-84 md:w-84 md:h-84 z-10 rounded-xl"
                />

            </motion.div>
        </section>
    );
}
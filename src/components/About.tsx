import { motion, } from "framer-motion";


export const About = () => {

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col md:flex-row items-center justify-start px-8 md:px-16 gap-16"
    >

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="md:w-1/2 text-left"
      >
        <h2 className="text-4xl font-bold mb-4">About Me</h2>
        <p className="text-muted-foreground leading-relaxed mb-6 text-3xl md:text-xl">
          Hey there 👋 I’m Harshit — a Software Engineer passionate about building
          scalable, elegant, and user-focused applications. I enjoy turning complex
          problems into simple, intuitive digital experiences.
        </p>
      
      </motion.div>
    </section>
  );
}

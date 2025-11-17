// src/components/Contact.tsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt } from 'react-icons/fa';

export const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thanks ${form.name}, your message has been sent!`);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="min-h-screen flex flex-col items-center justify-start px-6">
      <div>
         
        {/* Location Info */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-3 mt-4 text-lg font-medium text-primary"
        >
          <FaMapMarkerAlt className="text-red-500 text-2xl" />
          <span className="tracking-wide">Haldwani, Uttarakhand, India</span>

        </motion.div>
      </div>
      <div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-semibold mb-6 text-cyan-400"
        >
          Get In Touch
        </motion.h2>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 w-full max-w-md  p-6 rounded-2xl shadow-lg"
        >
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="p-3 rounded-lg  border border-gray-700 text-black focus:outline-none focus:border-cyan-400"
            required
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="p-3 rounded-lg  border border-gray-700 text-black focus:outline-none focus:border-cyan-400"
            required
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows={5}
            className="p-3 rounded-lg  border border-gray-700 text-black focus:outline-none focus:border-cyan-400"
            required
          ></textarea>
          <button
            type="submit"
            className="bg-cyan-500 hover:bg-cyan-600 text-white py-2 rounded-lg transition"
          >
            Send Message
          </button>
        </form>
      </div>

    </section>
  );
}

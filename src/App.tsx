/** 
 * @copyright 2025 Harshit Sah
 * @license Apache-2.0
 */

import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";


export const App = () => {
  return (
    <>
    <Navbar />
    <main className="pt-12 ml-6 mr-6 ">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>
    </>
  );
}

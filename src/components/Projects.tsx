import { motion } from "framer-motion";
const project_info = [
    
   { name:'Recipe Info',
     description:'',
     link:'https://github.com/sahashiharshit/recipe-creation-and-management'
   },
   { name: 'Chat App',
    description:'',
    link:'https://github.com/sahashiharshit/chatapp'
   } ,
   { name: 'Expense Tracker App',
    description:'',
    link:'https://github.com/sahashiharshit/Expenses-App-backend'
    },
   { name:'Grocery Management App',
    description:'',
    link:'https://github.com/sahashiharshit/groceryguardian'
   },
];
export const Projects = () => {

    return (
<section id="projects" className="min-h-screen grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
  {project_info.map((project, index) => (
    <motion.div
      key={project.name}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="bg-white/10 border border-white/20 rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow duration-300"
    >
      <h2 className="text-xl font-semibold mb-2">{project.name}</h2>
      <p className="text-gray-400 mb-3">{project.description || "No description yet."}</p>
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-400 hover:text-blue-500 underline"
      >
        View Project →
      </a>
    </motion.div>
  ))}
</section>

    );

}
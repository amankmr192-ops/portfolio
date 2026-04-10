import React from "react";
import { motion } from "framer-motion";

function App() {
  const projects = [
    {
      title: "Myntra Clone",
      desc: "E-commerce frontend clone with responsive UI, product listing, and modern design inspired by Myntra.",
      link: "https://boisterous-strudel-e6c314.netlify.app/"
    },
    {
    title: "Todo App",
    desc: "Task management app with add, delete, filter and local storage support.",
    link: "https://todoappbyaman192.netlify.app/",
    github: "https://github.com/amankmr192-ops/todo-app"
  }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-900 text-white">

      {/* Navbar */}
      <nav className="p-4 flex justify-between items-center border-b border-gray-800">
        <h1 className="text-xl font-bold">Aman</h1>
        <div className="space-x-6 text-sm">
          <a href="#about" className="hover:text-blue-400">About</a>
          <a href="#projects" className="hover:text-blue-400">Projects</a>
          <a href="#contact" className="hover:text-blue-400">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center py-24 px-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text"
        >
          Hi, I'm Aman 👋
        </motion.h1>

        <p className="mt-6 text-lg text-gray-300">
          Full Stack Developer | React | Python <br />
          Building modern, scalable web applications 🚀
        </p>
      </section>

      {/* About */}
      <section id="about" className="p-10 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-4">About Me</h2>
        <p className="text-gray-400 leading-relaxed">
          I am an MCA student passionate about building modern web applications.
          I enjoy working with React, APIs, and backend technologies like Python.
          I focus on writing clean, scalable code and continuously improving my skills.
        </p>
      </section>

      {/* Skills */}
      <section className="p-10 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6">Skills</h2>
        <div className="flex flex-wrap gap-3">
          {["HTML", "CSS", "JavaScript", "React.js", "Python", "SQL", "Git"].map(skill => (
            <span
              key={skill}
              className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full hover:bg-white/20 transition"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="p-10 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6">Projects</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl transition duration-300"
            >
              <h3 className="text-xl font-bold">{project.title}</h3>

              <p className="text-gray-400 mt-2">{project.desc}</p>

              <div className="mt-4 flex gap-4">
  <a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    className="px-4 py-2 bg-blue-500/20 border border-blue-400 rounded-lg text-blue-300 hover:bg-blue-500/30 transition"
  >
    Live →
  </a>

  <a
    href={project.github}
    target="_blank"
    rel="noopener noreferrer"
    className="px-4 py-2 bg-gray-700/40 border border-gray-500 rounded-lg text-gray-300 hover:bg-gray-700/60 transition"
  >
    GitHub →
  </a>
</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="p-10 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-4">Contact</h2>

        <p className="text-gray-400 mb-2">
          Email: <span className="text-white">amankmr192@gmail.com</span>
        </p>

        <a
          href="https://github.com/amankmr192-ops"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline"
        >
          GitHub Profile
        </a>
      </section>

      {/* Footer */}
      <footer className="text-center p-6 border-t border-gray-800 text-gray-500">
        © 2026 Aman | Built with React 🚀
      </footer>

    </div>
  );
}

export default App;
import React, { useState } from "react";
import {
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Moon,
  Sun,
  Code2,
  Database,
  Palette,
  Cpu,
} from "lucide-react";

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [darkMode, setDarkMode] = useState(false);

  const navItems = ["Home", "About", "Projects", "Contact"];

  const scrollToSection = (section) => {
    setActiveSection(section.toLowerCase());
    const element = document.getElementById(section.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-colors duration-300">
        {/* Navigation */}
        <nav className="fixed top-0 w-full bg-white/70 dark:bg-gray-900/80 backdrop-blur-md shadow-md z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-2xl font-bold text-indigo-700 dark:text-indigo-400">
                Prince Robosa
              </h1>

              {/* Desktop Nav */}
              <div className="hidden md:flex space-x-8">
                {navItems.map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`font-medium transition-colors duration-200 ${
                      activeSection === item.toLowerCase()
                        ? "text-indigo-600 dark:text-indigo-400"
                        : "text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              {/* Theme Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition"
              >
                {darkMode ? (
                  <Sun className="h-5 w-5 text-yellow-400" />
                ) : (
                  <Moon className="h-5 w-5 text-indigo-600" />
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Home Section */}
        <section
          id="home"
          className="min-h-screen flex flex-col items-center justify-center px-4 pt-16 text-center"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 text-gray-900 dark:text-white bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Prince Robosa
          </h1>
          <p className="text-xl md:text-2xl mb-6 text-gray-700 dark:text-gray-300">
            BS Computer Science Student at CvSU Bacoor Campus
          </p>
          <p className="text-lg max-w-2xl text-gray-600 dark:text-gray-400">
            I love building responsive and interactive websites using modern
            web technologies. I’m focused on creating beautiful, efficient, and
            accessible user experiences.
          </p>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="min-h-screen py-20 px-6 bg-white dark:bg-gray-900"
        >
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-gray-900 dark:text-white">
              About Me
            </h2>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="flex justify-center">
                <img
                  src="/images/f182aad9-ce5f-4c72-a442-ab992b5be355.jpeg"
                  className="w-72 h-72 object-cover rounded-2xl shadow-2xl border-4 border-indigo-500/80"
                  alt="Prince Robosa"
                />
              </div>

              <div className="text-left space-y-6">
                <p className="text-lg text-gray-700 dark:text-gray-300">
                  Hi! I’m{" "}
                  <strong className="text-indigo-600 dark:text-indigo-400">
                    Prince Robosa
                  </strong>
                  , a passionate developer focused on building beautiful and
                  functional digital experiences.
                </p>
                <p className="text-lg text-gray-700 dark:text-gray-300">
                  I enjoy working with front-end technologies like React and
                  TailwindCSS, and I’m exploring backend systems and databases
                  to become a well-rounded full-stack developer.
                </p>

                <h3 className="text-2xl font-semibold mt-10 text-indigo-700 dark:text-indigo-400">
                  Skills & Tools
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
                  {[
                    { icon: <Code2 />, name: "HTML & CSS" },
                    { icon: <Code2 />, name: "JavaScript" },
                    { icon: <Cpu />, name: "React" },
                    { icon: <Palette />, name: "TailwindCSS" },
                    { icon: <Database />, name: "MySQL" },
                    { icon: <Code2 />, name: "Python" },
                    { icon: <Code2 />, name: "Java" },
                  ].map((skill, i) => (
                    <div
                      key={i}
                      className="flex flex-col items-center justify-center p-4 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 hover:scale-105 transition-transform shadow-md"
                    >
                      <div className="text-indigo-600 dark:text-indigo-400 mb-2">
                        {skill.icon}
                      </div>
                      <p className="font-medium text-gray-800 dark:text-gray-200">
                        {skill.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className="min-h-screen py-20 px-6 bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950"
        >
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-gray-900 dark:text-white">
              My Projects
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "My Portfolio",
                  description:
                    "A responsive Portfolio that shows about myself and my skills.",
                  tech: ["HTML", "CSS", "JavaScript"],
                  github: "https://princerichardb.github.io/midterm/#bestfood",
                  image: "/images/Screenshot (513).png",
                },
                {
                  title: "Anime Gallery",
                  description:
                    "A gallery of anime pictures",
                  tech: ["HTML", "CSS"],
                  github: "https://princerichardb.github.io/chainsawgirl/",
                  image: "/images/Screenshot (514).png",
                },
              ].map((project, index) => (
                <div
                  key={index}
                  className="rounded-xl bg-white dark:bg-gray-800 overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all"
                >
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs font-medium px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-800 text-indigo-600 dark:text-indigo-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-100"
                      >
                        <Github className="h-4 w-4" /> View Project!!
                      </a>
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white"
                        >
                          <ExternalLink className="h-4 w-4" /> Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="min-h-screen py-20 px-6 bg-white dark:bg-gray-900 flex items-center"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-10 text-gray-900 dark:text-white">
              Get In Touch
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-12">
              Want to collaborate or have a project idea? Reach out — I’d love
              to connect!
            </p>

            <div className="space-y-6 max-w-lg mx-auto">
              {[
                {
                  icon: <Mail className="h-6 w-6 text-white" />,
                  label: "Email",
                  value: "princerobosa9@gmail.com",
                  link: "mailto:princerobosa9@gmail.com",
                },
                {
                  icon: <Github className="h-6 w-6 text-white" />,
                  label: "GitHub",
                  value: "github.com/Princerichardb",
                  link: "https://github.com/Princerichardb",
                },
                {
                  icon: <Linkedin className="h-6 w-6 text-white" />,
                  label: "LinkedIn",
                  value: "linkedin.com/in/prince-robosa",
                  link: "https://www.linkedin.com/in/prince-robosa",
                },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-6 rounded-xl bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 hover:scale-105 transition-transform shadow-md"
                >
                  <div className="bg-indigo-600 p-3 rounded-full">{item.icon}</div>
                  <div className="text-left">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {item.label}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-gray-600 dark:text-gray-400">
              © {new Date().getFullYear()} Prince Robosa. Built with ❤️ using
              React & TailwindCSS
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "GoldenFinance Analytics/Investment",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "REST API", "Data Visualization"],
    highlights: [
      "Built a comprehensive financial analytics platform with real-time data visualization",
      "Implemented responsive design with modern UI/UX principles for optimal user experience",
    ],
    featured: true,
    github: "https://github.com/Gerald450/Golden_Finance.git",
    demo: "https://golden-finance-xi.vercel.app/learn",
  },
  {
    title: "Health Appointment & Management System",
    stack: ["Node.js", "Express.js", "JavaScript"],
    highlights: [
      "Developed a full-stack healthcare management system during a hackathon",
      "Created efficient appointment scheduling and patient management features",
    ],
    featured: false,
    github: "https://kyle-muchipi.github.io/Telehealth/index.html",
    demo: "#",
  },
  {
    title: "Tumblr (iOS)",
    stack: ["Swift", "Xcode", "UIKit", "Nuke", "REST API", "JSON"],
    highlights: [
      "Developed a native iOS application replicating core Tumblr functionality",
      "Implemented image loading, caching, and RESTful API integration",
    ],
    featured: false,
    github: "https://github.com/chamboSimon/Project-6---Tumblr-Detail.git",
    demo: "#",
  },
  {
    title: "Fullstack Web Scraper",
    stack: ["Node.js", "Express", "Puppeteer", "Cheerio", "MongoDB", "Mongoose", "EJS"],
    highlights: [
      "Built a robust web scraping tool with data persistence using MongoDB",
      "Created a user-friendly interface for managing and viewing scraped data",
    ],
    featured: false,
    github: "https://github.com/chamboSimon/Web-Scrapper.git",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold text-center mb-12 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className={`relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow ${
                project.featured
                  ? "md:col-span-2 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 border-2 border-blue-200 dark:border-blue-700"
                  : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {project.featured && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-blue-600 text-white text-sm font-semibold rounded-full">
                  Featured
                </div>
              )}
              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <ul className="space-y-2 mb-6 text-gray-700 dark:text-gray-300">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-blue-600 dark:text-blue-400 mr-2">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex gap-4">
                  {project.github !== "#" && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  )}
                  {project.demo !== "#" && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      aria-label={`View ${project.title} demo`}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

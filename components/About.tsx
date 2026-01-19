"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold text-center mb-12 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>
        <motion.div
          className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-lg mb-4">
            I'm a Computer Science major with a Minor in Cybersecurity at the University of Arkansas at Pine Bluff, 
            graduating in May 2027. My passion lies in building practical, impactful software products that solve 
            real-world problems.
          </p>
          <p className="text-lg mb-4">
            I specialize in full-stack web development and iOS app development, working with modern technologies 
            like React, Next.js, TypeScript, Node.js, and Swift. Whether it's creating responsive web applications 
            or native iOS experiences, I enjoy the entire development lifecycle from concept to deployment.
          </p>
          <p className="text-lg">
            Beyond coding, I'm actively involved in research, hackathons, and professional development programs 
            that help me stay current with industry trends and best practices. I'm always eager to learn new 
            technologies and contribute to meaningful projects.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

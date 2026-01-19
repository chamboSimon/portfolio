"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const coursework = [
  "CS I",
  "CS II",
  "Software Engineering",
  "Calculus I/II",
  "Data Structures & Algorithms",
  "Discrete Mathematics",
  "Networking",
  "Web Development (Udemy)",
];

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold text-center mb-12 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Education
        </motion.h2>

        <motion.div
          className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-start gap-4 mb-6">
            <GraduationCap className="w-8 h-8 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                University of Arkansas at Pine Bluff
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-1">
                Pine Bluff, AR
              </p>
              <p className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">
                B.S. Computer Science, Minor in Cybersecurity
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                Graduation: May 2027
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Relevant Coursework
            </h4>
            <div className="flex flex-wrap gap-2">
              {coursework.map((course) => (
                <span
                  key={course}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-lg text-sm"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";

const awards = [
  "PayPal Career Academy Scholar",
  "Honor Roll Student (Spring 2022/2025)",
  "University Scholarship Recipient",
  "Chancellor's List (Spring 2024)",
  "CodePath Scholar",
  "UAPB Foundation Scholarship Recipient (Spring 2024/Spring 2025)",
  "UALR Math Day Competition (Top 10)",
  "Ray Greenly Scholarship Recipient (NRF Student Program 2025)",
  "HBCU20X20 Apprenticeship Universe",
  "TMCF Devcon ATL Scholar",
];

export default function Awards() {
  return (
    <section
      id="awards"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold text-center mb-12 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Awards & Honors
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {awards.map((award, index) => (
            <motion.div
              key={award}
              className="flex items-start gap-4 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Award className="w-6 h-6 text-yellow-500 dark:text-yellow-400 flex-shrink-0 mt-1" />
              <p className="text-gray-800 dark:text-gray-200 font-medium">
                {award}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  logoSrc?: string;
  logoAlt?: string;
}

const experiences: Experience[] = [
  {
    role: "Software Engineering Fellow",
    company: "Headstarter",
    location: "Remote",
    period: "July 2024 – Sep 2024",
    bullets: [
      "Collaborated with cross-functional teams to develop scalable web applications",
      "Implemented best practices in software engineering and agile methodologies",
      "Contributed to open-source projects and participated in code reviews",
    ],
    logoSrc: "/experience/theheadstarter_logo.jpeg",
    logoAlt: "Headstarter logo",
  },
  {
    role: "Research Assistant/Web Developer",
    company: "University of Arkansas at Pine Bluff",
    location: "Pine Bluff, AR",
    period: "Feb 2024 – Present",
    bullets: [
      "Developed and maintained web applications for research projects",
      "Assisted in data collection and analysis for academic research initiatives",
      "Collaborated with faculty members on technology-driven solutions",
    ],
    logoSrc: "/experience/uapb-logo.jpg",
    logoAlt: "University of Arkansas at Pine Bluff logo",
  },
  {
    role: "Member",
    company: "Carolyn F. Blakely Honors Program",
    location: "University of Arkansas at Pine Bluff",
    period: "Oct 2023 – Present",
    bullets: [
      "Participated in rigorous academic coursework and research opportunities",
      "Engaged in leadership development and community service activities",
    ],
    logoSrc: "/experience/uapb-logo.jpg",
    logoAlt: "Carolyn F. Blakely Honors Program logo",
  },
  {
    role: "Program Fellow",
    company: "PayPal Career Academy Program",
    location: "Remote",
    period: "Mar 2025 – Aug 2025",
    bullets: [
      "Completed comprehensive training in software engineering and fintech",
      "Worked on real-world projects with industry mentors",
      "Developed expertise in payment systems and financial technology",
    ],
    logoSrc: "/experience/paypal-3384015_1920.png",
    logoAlt: "PayPal logo",
  },
];

// Helper function to get initials from company name
const getInitials = (company: string): string => {
  const words = company.split(" ");
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return company.substring(0, 2).toUpperCase();
};

// Logo component with placeholder fallback
const ExperienceLogo = ({
  logoSrc,
  logoAlt,
  company,
}: {
  logoSrc?: string;
  logoAlt?: string;
  company: string;
}) => {
  const [imageError, setImageError] = React.useState(false);

  if (logoSrc && !imageError) {
    return (
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-lg overflow-hidden bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 shadow-md">
        <Image
          src={logoSrc}
          alt={logoAlt || `${company} logo`}
          fill
          className="object-contain p-2"
          onError={() => setImageError(true)}
        />
      </div>
    );
  }

  // Placeholder with initials
  return (
    <div className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-lg flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-500 text-white font-bold text-xl sm:text-2xl shadow-md">
      {getInitials(company)}
    </div>
  );
};

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Experience
        </motion.h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="bg-white dark:bg-gray-900 rounded-xl p-6 sm:p-8 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow backdrop-blur-sm bg-opacity-95 dark:bg-opacity-95">
                <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
                  {/* Logo Section */}
                  <div className="flex justify-center sm:justify-start">
                    <ExperienceLogo
                      logoSrc={exp.logoSrc}
                      logoAlt={exp.logoAlt}
                      company={exp.company}
                    />
                  </div>

                  {/* Content Section */}
                  <div className="flex-1 min-w-0">
                    {/* Header: Role, Company, Dates */}
                    <div className="mb-4">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-1">
                            {exp.role}
                          </h3>
                          <p className="text-lg sm:text-xl text-blue-600 dark:text-blue-400 font-semibold">
                            {exp.company}
                          </p>
                        </div>
                        <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400 font-medium whitespace-nowrap">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                        {exp.location}
                      </p>
                    </div>

                    {/* Bullet Points */}
                    <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                      {exp.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-blue-600 dark:text-blue-400 mt-1.5 flex-shrink-0">•</span>
                          <span className="text-sm sm:text-base leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

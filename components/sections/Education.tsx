// components/sections/Education.tsx
"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { education, Education as EducationItem } from '@/data/education';
import { useScrollSection } from '@/hooks/use-scroll-section';
import { FaGraduationCap, FaMapMarkerAlt, FaLink } from 'react-icons/fa';

const Education: React.FC = () => {
  const { ref, isVisible } = useScrollSection();

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8" ref={ref}>
      <motion.h2 
        className="text-2xl sm:text-3xl font-bold text-primary flex items-center justify-center mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        Education
      </motion.h2>
      
      <div className="max-w-4xl mx-auto">
        {education.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="bg-card rounded-lg p-6 md:p-8 border border-border mb-6"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <FaGraduationCap className="text-primary text-2xl" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                  {edu.degree}
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-sm text-foreground/70 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{edu.institution}</span>
                    <a 
                      href={edu.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 transition-colors"
                    >
                      <FaLink className="text-xs" />
                    </a>
                  </div>
                  {edu.location && (
                    <div className="flex items-center gap-1">
                      <FaMapMarkerAlt className="text-xs" />
                      <span>{edu.location}</span>
                    </div>
                  )}
                  <span>{edu.duration}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;

"use client";
import React from 'react'
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import StyledPic from '../Styledpic';
import { FaLightbulb, FaCode, FaPizzaSlice, FaHiking, FaPuzzlePiece, FaChalkboardTeacher } from 'react-icons/fa';
import { useScrollSection } from '@/hooks/use-scroll-section';
import { CardSpotlight } from '../ui/card-spotlight';


const AboutMe: React.FC = () => {
  const { ref, isVisible } = useScrollSection();

  return (
    <div id="about" className="relative w-full flex flex-col sm:flex-row align-center justify-center scroll-mt-20 py-8" ref={ref}>
      <motion.div 
      className="w-full sm:w-[85%] pr-0 sm:pr-6 mb-8 sm:mb-0 sm:ml-[-20px]"
        initial={{ opacity: 0, x: -50 }}
        animate={isVisible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
          <Card className="w-full bg-card text-card-foreground">
          <CardHeader>
            <CardTitle className="text-2xl sm:text-3xl font-bold text-primary flex items-center">
              About Me
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm sm:text-base text-foreground space-y-4">
            <p>
              👋 Hello there! <br></br>I&apos;m Ken Tanaka, a Software Development Team Leader with extensive experience in designing, developing, and operating modern web and mobile applications. Strong background in frontend and backend development using React, Node.js, and TypeScript, with hands-on leadership across multiple technology stacks.
            </p>
            <p>
              <FaCode className="inline-block mr-2" /> 
              Experienced in cloud infrastructure, DevOps workflows, and system scalability, while maintaining high standards of code quality and team collaboration. I lead development teams in building scalable applications for global clients, define technical standards, and mentor engineers to ensure consistent quality.
            </p>
            <p>
              Throughout my career, I&apos;ve worked with diverse technology stacks and delivered enterprise-grade solutions:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Led development teams in building scalable web and mobile applications for global clients</li>
              <li>Designed frontend architectures using React, Next.js, and TypeScript, and oversaw backend development using Node.js, NestJS, and RESTful APIs</li>
              <li>Managed cloud deployments and CI/CD pipelines using AWS and GitHub Actions, ensuring stable and secure production environments</li>
            </ul>
            <p>
              I&apos;m passionate about creating solutions that make a real impact, whether it&apos;s streamlining workflows, improving user experiences, or building scalable infrastructure. I believe in writing clean, maintainable code and continuously learning new technologies to stay at the forefront of software engineering.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

export default AboutMe

// data/workExperience.ts
import { FaBriefcase, FaPython, FaDatabase, FaAws, FaReact, FaCode, FaServer } from 'react-icons/fa';
import { SiTypescript, SiNestjs, SiPostgresql, SiGraphql, SiNextdotjs, SiDocker, SiGithubactions, SiVuedotjs, SiMongodb, SiRedis, SiReact } from 'react-icons/si';
import React from 'react';

export interface Skill {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface WorkExperience {
  company: string;
  position: string;
  duration: string;
  location?: string;
  year: number;
  description: string[];
  skills: Skill[];
  logo: string;
}

export const workExperiences: WorkExperience[] = [
  {
    company: "Axiomora",
    position: "Team Leader / Senior Full-Stack Engineer",
    duration: "Jul 2023 – Present",
    location: "Tokyo, Japan",
    year: 2023,
    description: [
      "Lead development teams in building scalable web and mobile applications for global clients.",
      "Design frontend architectures using React, Next.js, and TypeScript, and oversee backend development using Node.js, NestJS, and RESTful APIs.",
      "Define technical standards, conduct code reviews, and mentor engineers to ensure consistent quality.",
      "Coordinate with product and business stakeholders to align technical solutions with business objectives.",
      "Manage cloud deployments and CI/CD pipelines using AWS and GitHub Actions, ensuring stable and secure production environments.",
    ],
    skills: [
      { name: "React", icon: FaReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React Native", icon: SiReact },
      { name: "Node.js", icon: FaServer },
      { name: "NestJS", icon: SiNestjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "AWS", icon: FaAws },
      { name: "Docker", icon: SiDocker },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Redis", icon: SiRedis },
    ],
    logo: "https://axiomora.tech/",
  },
  {
    company: "Readytowork",
    position: "Senior Full-Stack Developer",
    duration: "Apr 2020 – Jun 2023",
    location: "Tokyo, Japan",
    year: 2020,
    description: [
      "Developed enterprise-grade web applications using React, Vue.js, and TypeScript.",
      "Built backend services with Node.js, Express.js, and GraphQL, supporting high-traffic applications.",
      "Implemented authentication systems using JWT and integrated third-party services such as payment gateways.",
      "Collaborated in Agile/Scrum teams and contributed to architectural decisions and performance optimization.",
    ],
    skills: [
      { name: "React", icon: FaReact },
      { name: "Vue.js", icon: SiVuedotjs },
      { name: "Node.js", icon: FaServer },
      { name: "Express.js", icon: FaServer },
      { name: "TypeScript", icon: SiTypescript },
      { name: "GraphQL", icon: SiGraphql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Docker", icon: SiDocker },
    ],
    logo: "https://readytowork.jp/"
  },
  {
    company: "Pulse Marketing",
    position: "Full-Stack Software Engineer",
    duration: "Nov 2017 – Mar 2020",
    location: "Tokyo, Japan",
    year: 2017,
    description: [
      "Delivered full-stack solutions for multiple client projects, focusing on responsive frontend development and reliable backend APIs.",
      "Developed user interfaces using React and modern CSS frameworks, and backend systems using Node.js and PHP (Laravel).",
      "Assisted in cloud deployment and application monitoring, gaining practical experience in DevOps and production support.",
    ],
    skills: [
      { name: "React", icon: FaReact },
      { name: "Node.js", icon: FaServer },
      { name: "PHP", icon: FaCode },
      { name: "Laravel", icon: FaCode },
      { name: "AWS", icon: FaAws },
    ],
    logo: "https://pulsemarketing.jp/"
  }
];

// components/SkillsGrid.tsx
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaPython, FaDatabase, FaCode, FaReact, FaJs, FaNodeJs, FaGithub, FaAws, FaBrain, FaHtml5, FaCss3Alt, FaPalette } from 'react-icons/fa';
import { SiTypescript, SiNextdotjs, SiNestjs, SiPostgresql, SiMongodb, SiRedis, SiVuedotjs, SiGraphql, SiReact, SiDocker, SiFirebase, SiGooglecloud, SiJenkins, SiNginx, SiVercel, SiCloudflare, SiJest, SiCypress, SiPlaywright, SiStripe, SiPaypal, SiJira, SiPhp, SiLaravel, SiExpress, SiRedux, SiTailwindcss, SiMysql } from 'react-icons/si';

const SkillsGrid = () => {
  const skills = useMemo(() => [
    // Frontend
    { icon: <FaReact />, name: 'React' },
    { icon: <SiReact />, name: 'React Native' },
    { icon: <SiNextdotjs />, name: 'Next.js' },
    { icon: <SiVuedotjs />, name: 'Vue.js' },
    { icon: <SiTypescript />, name: 'TypeScript' },
    { icon: <FaJs />, name: 'JavaScript' },
    { icon: <SiRedux />, name: 'Redux Toolkit' },
    { icon: <SiTailwindcss />, name: 'Tailwind CSS' },
    { icon: <FaPalette />, name: 'Material UI' },
    { icon: <FaHtml5 />, name: 'HTML5' },
    { icon: <FaCss3Alt />, name: 'CSS3' },
    // Backend
    { icon: <FaNodeJs />, name: 'Node.js' },
    { icon: <SiExpress />, name: 'Express.js' },
    { icon: <SiNestjs />, name: 'NestJS' },
    { icon: <SiPhp />, name: 'PHP' },
    { icon: <SiLaravel />, name: 'Laravel' },
    { icon: <FaPython />, name: 'Python' },
    { icon: <SiGraphql />, name: 'GraphQL' },
    { icon: <SiPostgresql />, name: 'PostgreSQL' },
    { icon: <SiMysql />, name: 'MySQL' },
    { icon: <SiMongodb />, name: 'MongoDB' },
    { icon: <SiRedis />, name: 'Redis' },
    // DevOps & Cloud
    { icon: <FaAws />, name: 'AWS' },
    { icon: <SiGooglecloud />, name: 'GCP' },
    { icon: <SiDocker />, name: 'Docker' },
    { icon: <FaGithub />, name: 'GitHub Actions' },
    { icon: <SiJenkins />, name: 'Jenkins' },
    { icon: <SiNginx />, name: 'Nginx' },
    { icon: <SiVercel />, name: 'Vercel' },
    { icon: <SiCloudflare />, name: 'Cloudflare' },
    // Testing & Tools
    { icon: <SiJest />, name: 'Jest' },
    { icon: <SiCypress />, name: 'Cypress' },
    { icon: <SiPlaywright />, name: 'Playwright' },
    { icon: <SiStripe />, name: 'Stripe' },
    { icon: <SiPaypal />, name: 'PayPal' },
    { icon: <SiFirebase />, name: 'Firebase' },
  ], []);

  const skillVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.05 * i,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="grid grid-cols-4 gap-3 sm:gap-5 md:gap-6 mb-8 -mx-2 sm:mx-0"
    >
      {skills.map((skill, index) => (
        <motion.div
          key={skill.name}
          custom={index}
          variants={skillVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
          className="bg-card text-card-foreground rounded-lg p-3 sm:p-4 text-center flex flex-col items-center justify-center"
        >
          <div className="text-3xl sm:text-4xl md:text-5xl mb-2 text-primary">{skill.icon}</div>
          <p className="text-xs sm:text-sm md:text-base font-medium">{skill.name}</p>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default SkillsGrid;

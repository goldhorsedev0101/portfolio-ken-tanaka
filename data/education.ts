// data/education.ts
import { FaGraduationCap, FaMapMarkerAlt } from 'react-icons/fa';
import React from 'react';

export interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  year: number;
  website: string;
}

export const education: Education[] = [
  {
    degree: "Bachelor of Engineering in Computer Science",
    institution: "Tokyo Institute of Technology",
    location: "Tokyo, Japan",
    duration: "2013 – 2017",
    year: 2013,
    website: "https://www.isct.ac.jp/",
  }
];

import type { NavLink, Skill, Experience, Project, ContactInfo, SocialLink } from './types';
import { Github, Instagram, Linkedin, Mail, MapPin, Phone, Briefcase } from 'lucide-react';
import React from 'react';

export const navLinks: NavLink[] = [
  { name: 'About', hash: '#about' },
  { name: 'Skills', hash: '#skills' },
  { name: 'Experience', hash: '#experience' },
  { name: 'Projects', hash: '#projects' },
  { name: 'Interests', hash: '#interests' },
  { name: 'Contact', hash: '#contact' },
];

export const skills: Skill[] = [
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'Framer Motion', category: 'Frontend' },
  { name: 'HTML5', category: 'Frontend' },
  { name: 'CSS3', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'Python', category: 'Backend' },
  { name: 'Firebase', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Backend' },
  { name: 'MongoDB', category: 'Backend' },
  { name: 'TensorFlow', category: 'Machine Learning / Data' },
  { name: 'PyTorch', category: 'Machine Learning / Data' },
  { name: 'Scikit-learn', category: 'Machine Learning / Data' },
  { name: 'Pandas', category: 'Machine Learning / Data' },
  { name: 'NumPy', category: 'Machine Learning / Data' },
  { name: 'Git', category: 'Tools & Platforms' },
  { name: 'Docker', category: 'Tools & Platforms' },
  { name: 'Vercel', category: 'Tools & Platforms' },
  { name: 'Jira', category: 'Tools & Platforms' },
  { name: 'Figma', category: 'Tools & Platforms' },
  { name: 'AWS', category: 'Tools & Platforms' },
];

export const experiences: Experience[] = [
  {
    type: 'Open Source',
    title: 'Open Source Contributor',
    organization: 'Project Awesome',
    location: 'Remote',
    duration: 'Jan 2023 – Present',
    description: 'Contributed to a popular open-source library focused on web accessibility.',
    responsibilities: [
      'Developed and shipped new features for the core component library.',
      'Fixed critical bugs, improving performance by 15%.',
      'Wrote comprehensive documentation and tutorials for new users.',
    ],
    skills: ['React', 'TypeScript', 'Jest', 'CI/CD'],
  },
  {
    type: 'Campus Role',
    title: 'Lead, University Coding Club',
    organization: 'State University',
    location: 'Campus City, USA',
    duration: 'Sep 2022 – May 2023',
    description: 'Led a team of students to organize workshops and hackathons.',
    responsibilities: [
      'Organized weekly coding workshops on topics like Web Dev, ML, and Competitive Programming.',
      'Mentored 20+ junior members in their first hackathon projects.',
      'Managed club budget and secured sponsorship from tech companies.',
    ],
    skills: ['Leadership', 'Event Management', 'Public Speaking', 'Python'],
  },
  {
    type: 'Virtual Experience',
    title: 'Data Science Virtual Intern',
    organization: 'TechCorp',
    location: 'Virtual',
    duration: 'June 2022 – Aug 2022',
    description: 'Completed a virtual experience program focused on data analysis and machine learning.',
    responsibilities: [
      'Analyzed customer behavior data to identify key trends.',
      'Built a predictive model to forecast sales with 90% accuracy.',
      'Presented findings to a panel of senior data scientists.',
    ],
    skills: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib'],
  },
];

export const projects: Project[] = [
  {
    title: 'AI-Powered E-commerce Platform',
    description: 'A full-stack e-commerce site with personalized recommendations using a collaborative filtering model.',
    techStack: ['Next.js', 'Python', 'Firebase', 'TensorFlow', 'Stripe'],
    imageUrlId: 'project_1',
    githubUrl: '#',
    liveDemoUrl: '#',
    isFeatured: true,
    category: 'ML',
  },
  {
    title: 'Real-time Collaborative Whiteboard',
    description: 'A web application that allows multiple users to draw and collaborate on a shared canvas in real-time.',
    techStack: ['React', 'Node.js', 'Socket.IO', 'MongoDB'],
    imageUrlId: 'project_2',
    githubUrl: '#',
    liveDemoUrl: '#',
    isFeatured: true,
    category: 'Development',
  },
  {
    title: 'Portfolio Website Template',
    description: 'A sleek, modern, and fully responsive portfolio template for developers built with Next.js and Framer Motion.',
    techStack: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    imageUrlId: 'project_3',
    githubUrl: '#',
    liveDemoUrl: '#',
    isFeatured: false,
    category: 'Design',
  },
  {
    title: 'Fitness Tracker Mobile App',
    description: 'A cross-platform mobile app to track workouts, set goals, and visualize progress over time.',
    techStack: ['React Native', 'Firebase', 'Chart.js'],
    imageUrlId: 'project_4',
    githubUrl: '#',
    liveDemoUrl: '#',
    isFeatured: false,
    category: 'Development',
  },
];

export const contactInfo: ContactInfo[] = [
  { name: 'Email', value: 'shreya.raut@example.com', icon: Mail },
  { name: 'Phone', value: '+1 (555) 123-4567', icon: Phone },
  { name: 'Location', value: 'City, State, USA', icon: MapPin },
];

const createSocialIcon = (IconComponent: React.ComponentType<any>) => (props: { className?: string }) => <IconComponent {...props} />;

export const socialLinks: SocialLink[] = [
  { name: 'GitHub', url: '#', icon: createSocialIcon(Github) },
  { name: 'LinkedIn', url: '#', icon: createSocialIcon(Linkedin) },
  { name: 'Instagram', url: '#', icon: createSocialIcon(Instagram) },
  { name: 'Portfolio', url: '#', icon: createSocialIcon(Briefcase) },
];

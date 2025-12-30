"use client";

import SectionWrapper from '@/components/section-wrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { skills } from '@/lib/data';
import type { SkillCategory } from '@/lib/types';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Cpu, Database, Code, Wrench } from 'lucide-react';

const categoryIcons: Record<SkillCategory, React.ReactNode> = {
  'Frontend': <Code className="h-6 w-6 text-primary" />,
  'Backend': <Database className="h-6 w-6 text-primary" />,
  'Machine Learning / Data': <Cpu className="h-6 w-6 text-primary" />,
  'Tools & Platforms': <Wrench className="h-6 w-6 text-primary" />,
};

const Skills = () => {
  const categorizedSkills = skills.reduce((acc, skill) => {
    (acc[skill.category] = acc[skill.category] || []).push(skill);
    return acc;
  }, {} as Record<SkillCategory, typeof skills>);
  
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <SectionWrapper
      id="skills"
      title="My Tech Stack"
      subtitle="Technologies and tools I'm proficient in."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {(Object.keys(categorizedSkills) as SkillCategory[]).map((category, index) => (
          <motion.div
            key={category}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-colors duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  {categoryIcons[category]}
                  <CardTitle className="text-xl font-semibold">{category}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {categorizedSkills[category].map((skill) => (
                  <Badge key={skill.name} variant="secondary" className="bg-accent/20 text-accent-foreground hover:bg-accent/30">
                    {skill.name}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Skills;

"use client";

import SectionWrapper from '@/components/section-wrapper';
import { experiences } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

const Experience = () => {
  return (
    <SectionWrapper
      id="experience"
      title="Professional Journey"
      subtitle="My career path and contributions so far."
    >
      <div className="relative flex flex-col gap-12">
        {/* Timeline Line */}
        <div className="absolute left-4 top-0 h-full w-0.5 bg-border/50 transform -translate-x-1/2 md:left-1/2"></div>
        
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="relative pl-10 md:pl-0"
          >
            {/* Dot */}
            <div className="absolute left-4 top-1 h-4 w-4 rounded-full bg-primary border-4 border-background transform -translate-x-1/2 md:left-1/2"></div>

            <div className={`flex flex-col md:flex-row items-start ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="md:w-1/2">
                <div className={`p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50 shadow-lg ${index % 2 !== 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                  <Badge variant={exp.type === 'Open Source' ? 'default' : 'secondary'} className="mb-2 bg-primary/20 text-primary border-primary/30">{exp.type}</Badge>
                  <h3 className="text-xl font-bold">{exp.title}</h3>
                  <p className="font-medium text-accent">{exp.organization}</p>
                  <p className="mt-2 text-muted-foreground">{exp.description}</p>
                  <ul className="mt-4 space-y-2 list-disc list-inside text-sm text-foreground/80">
                    {exp.responsibilities.map((resp, i) => <li key={i}>{resp}</li>)}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.skills.map(skill => <Badge key={skill} variant="outline">{skill}</Badge>)}
                  </div>
                </div>
              </div>
              <div className="md:w-1/2 mt-2 md:mt-0">
                <div className={`p-2 ${index % 2 !== 0 ? 'md:text-left' : 'md:text-right'} ${index % 2 !== 0 ? 'md:ml-8' : 'md:mr-8'}`}>
                    <p className="font-semibold text-primary">{exp.duration}</p>
                    <p className="text-muted-foreground text-sm">{exp.location}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Experience;

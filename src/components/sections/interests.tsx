"use client";

import SectionWrapper from '@/components/section-wrapper';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Plane, BookOpen, Mountain, Code, Film, Music, Palette } from 'lucide-react';

const interests = [
  { name: 'Traveling', icon: Plane },
  { name: 'Reading', icon: BookOpen },
  { name: 'Hiking', icon: Mountain },
  { name: 'Open Source', icon: Code },
  { name: 'Cinema', icon: Film },
  { name: 'Music', icon: Music },
  { name: 'Art & Design', icon: Palette },
];

const Interests = () => {
    const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };
  return (
    <SectionWrapper
      id="interests"
      title="Beyond the Code"
      subtitle="Things I enjoy doing in my free time."
    >
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {interests.map((interest, index) => (
          <motion.div
            key={interest.name}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-accent/20 hover:text-accent-foreground transition-all duration-300 transform hover:-translate-y-1">
              <CardContent className="p-4 flex flex-col items-center justify-center gap-2 aspect-square">
                <interest.icon className="h-8 w-8 text-primary" />
                <p className="text-sm font-medium text-center">{interest.name}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Interests;

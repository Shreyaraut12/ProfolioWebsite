"use client";

import SectionWrapper from '@/components/section-wrapper';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, Lightbulb, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile_picture');

  const highlights = [
    { icon: GraduationCap, title: 'Education', text: 'B.S. in Computer Science, State University' },
    { icon: Lightbulb, title: 'Interests', text: 'AI, Web3, UX/UI Design' },
    { icon: Trophy, title: 'Goals', text: 'Impactful Software Engineer' },
  ];
  
  const stats = [
    { value: '3+', label: 'Years Learning' },
    { value: '10+', label: 'Projects Built' },
    { value: '500+', label: 'Contributions' },
  ];

  return (
    <SectionWrapper
      id="about"
      title="About Me"
      subtitle="A little bit about my journey and passions."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
        <motion.div 
          className="md:col-span-1 flex justify-center"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {profileImage && (
            <Image
              src={profileImage.imageUrl}
              alt={profileImage.description}
              width={250}
              height={250}
              className="rounded-full object-cover border-4 border-primary shadow-lg"
              data-ai-hint={profileImage.imageHint}
            />
          )}
        </motion.div>

        <div className="md:col-span-2 space-y-6">
          <p className="text-lg text-foreground/80">
            I'm a computer science student with a strong passion for developing scalable web applications and exploring the frontiers of artificial intelligence. My journey in tech started with a simple "Hello, World!" and has since grown into a full-fledged passion for creating meaningful digital experiences. I thrive in collaborative environments and I'm always eager to learn new technologies.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {highlights.map((item, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur-sm border-border/50">
                <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                  <item.icon className="h-6 w-6 text-primary" />
                  <CardTitle className="text-base font-semibold">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        {stats.map((stat, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <p className="text-5xl font-bold text-primary">{stat.value}</p>
            <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default About;

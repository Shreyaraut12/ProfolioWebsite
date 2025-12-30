"use client";

import { useState } from 'react';
import SectionWrapper from '@/components/section-wrapper';
import { projects } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type Category = 'All' | 'Development' | 'ML' | 'Design';

const Projects = () => {
  const [filter, setFilter] = useState<Category>('All');
  const categories: Category[] = ['All', 'Development', 'ML', 'Design'];

  const filteredProjects = projects.filter(p => filter === 'All' || p.category === filter);

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <SectionWrapper
      id="projects"
      title="My Creations"
      subtitle="A selection of projects I've worked on."
    >
      <div className="flex justify-center mb-8">
        <div className="p-1 rounded-lg bg-card/50 flex gap-1">
          {categories.map(cat => (
            <Button
              key={cat}
              variant="ghost"
              onClick={() => setFilter(cat)}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                filter === cat ? 'bg-primary text-primary-foreground' : 'text-foreground/70 hover:bg-accent/20'
              )}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
        layout
      >
        {filteredProjects.map((project, index) => {
          const projectImage = PlaceHolderImages.find(p => p.id === project.imageUrlId);
          return (
            <motion.div
              key={project.title + filter}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={{ duration: 0.3, delay: index * 0.1 }}
              layout
            >
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-colors duration-300 overflow-hidden flex flex-col">
                {projectImage && (
                  <div className="relative h-48 w-full">
                     <Image
                      src={projectImage.imageUrl}
                      alt={projectImage.description}
                      fill
                      className="object-cover"
                      data-ai-hint={projectImage.imageHint}
                    />
                    {project.isFeatured && (
                      <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">Featured</Badge>
                    )}
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map(tech => <Badge key={tech} variant="secondary">{tech}</Badge>)}
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`GitHub for ${project.title}`}>
                    <Button variant="ghost" size="icon"><Github className="h-5 w-5" /></Button>
                  </a>
                  <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Live demo for ${project.title}`}>
                    <Button variant="ghost" size="icon"><ExternalLink className="h-5 w-5" /></Button>
                  </a>
                </CardFooter>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </SectionWrapper>
  );
};

export default Projects;

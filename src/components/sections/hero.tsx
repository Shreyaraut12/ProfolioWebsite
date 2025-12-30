"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const Hero = () => {
  const bgImage = PlaceHolderImages.find(p => p.id === 'hero_background');

  return (
    <section className="relative w-screen h-[100vh] flex items-center justify-center text-center overflow-hidden">
      {bgImage && (
         <Image
            src={bgImage.imageUrl}
            alt={bgImage.description}
            fill
            className="object-cover z-0"
            quality={80}
            priority
            data-ai-hint={bgImage.imageHint}
          />
      )}
      <div className="absolute inset-0 bg-background/70 backdrop-blur-sm"></div>
      
      <motion.div
        className="relative z-10 flex flex-col items-center gap-6 px-4"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.h1 
          className="text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-primary via-cyan-300 to-blue-400 font-headline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Hi, I’m Shreya Raut
        </motion.h1>
        <motion.p 
          className="text-xl md:text-2xl font-medium text-foreground/80"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          Aspiring Full-Stack Developer & Machine Learning Enthusiast
        </motion.p>
        <motion.p 
          className="max-w-xl text-foreground/60"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          A dedicated and curious college student, passionate about building innovative solutions that blend creative design with robust technology.
        </motion.p>
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <a href="#projects">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground border-primary border">View Projects</Button>
          </a>
          <a href="#contact">
            <Button size="lg" variant="outline" className="border-accent text-accent-foreground hover:bg-accent hover:text-accent-foreground bg-transparent">Contact Me</Button>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;

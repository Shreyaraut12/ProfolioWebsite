"use client";

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
  title: string;
  subtitle: string;
}

const SectionWrapper = ({ id, children, className, title, subtitle }: SectionWrapperProps) => {
  return (
    <motion.section
      id={id}
      className={cn("w-full max-w-5xl py-24 sm:py-32 px-4", className)}
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl font-headline">{title}</h2>
        <p className="mt-2 text-lg leading-8 text-foreground/70">{subtitle}</p>
      </div>
      {children}
    </motion.section>
  );
};

export default SectionWrapper;

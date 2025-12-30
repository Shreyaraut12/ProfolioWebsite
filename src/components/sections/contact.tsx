"use client";

import SectionWrapper from '@/components/section-wrapper';
import ContactForm from '@/components/contact-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { contactInfo, socialLinks } from '@/lib/data';

const Contact = () => {
  return (
    <SectionWrapper
      id="contact"
      title="Get In Touch"
      subtitle="I'm always open to discussing new projects, creative ideas or opportunities."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <ContactForm />
        </div>
        <div className="space-y-4">
          {contactInfo.map((info) => (
            <Card key={info.name} className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                <info.icon className="h-6 w-6 text-primary" />
                <CardTitle className="text-base font-semibold">{info.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <a href={info.name === 'Email' ? `mailto:${info.value}` : (info.name === 'Phone' ? `tel:${info.value}` : '#')} className="text-sm text-muted-foreground break-all hover:text-primary transition-colors">
                  {info.value}
                </a>
              </CardContent>
            </Card>
          ))}
          <div className="flex gap-4 pt-4 justify-center md:justify-start">
             {socialLinks.map((social) => (
              <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                <social.icon className="h-7 w-7 text-foreground/70 hover:text-primary transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;

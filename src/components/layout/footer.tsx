import { socialLinks, navLinks } from '@/lib/data';

const Footer = () => {
  return (
    <footer className="w-full border-t border-border/50 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <p className="font-bold text-lg text-primary">Shreya Raut</p>
            <p className="text-sm text-foreground/60">Aspiring Full-Stack Developer & Machine Learning Enthusiast</p>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a key={link.hash} href={link.hash} className="text-sm text-foreground/70 hover:text-primary transition-colors">
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                <social.icon className="h-6 w-6 text-foreground/70 hover:text-primary transition-colors" />
              </a>
            ))}
          </div>
        </div>
        <div className="text-center text-xs text-foreground/50 mt-8 pt-8 border-t border-border/20">
          <p>&copy; {new Date().getFullYear()} Shreya Raut. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

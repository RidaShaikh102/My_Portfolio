import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Mail, Linkedin, Github, Heart } from 'lucide-react';

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  const socialLinks = [
    { icon: Mail, label: 'Email', href: 'mailto:rida.shaikh@example.com' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
    { icon: Github, label: 'GitHub', href: 'https://github.com' },
  ];

  return (
    <footer id="contact" ref={ref} className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center space-y-8"
        >
          {/* Name and Title */}
          <div>
            <h3 className="text-2xl sm:text-3xl bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-2">
              Rida Shaikh
            </h3>
            <p className="text-purple-300">
              Flutter Developer & Graphic Designer
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4">
            {socialLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="p-3 bg-white/5 backdrop-blur-md rounded-full border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
                  aria-label={link.label}
                >
                  <Icon className="w-5 h-5 text-purple-300 group-hover:text-white transition-colors" />
                </motion.a>
              );
            })}
          </div>

          {/* Contact Email */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <a 
              href="mailto:rida.shaikh@example.com"
              className="text-purple-300 hover:text-white transition-colors inline-block"
            >
              rida.shaikh@example.com
            </a>
          </motion.div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-sm text-purple-300 flex items-center justify-center gap-2"
          >
            © 2026 Rida Shaikh. Made with
            <Heart className="w-4 h-4 text-red-400 fill-red-400 animate-pulse" />
            All rights reserved.
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
}

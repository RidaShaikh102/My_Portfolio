import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Mail, Linkedin, Github, Twitter, Send } from 'lucide-react';

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const socialLinks = [
    { icon: Mail, label: 'Email', href: 'mailto:rida.shaikh@example.com', handle: 'rida.shaikh@example.com' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com', handle: '/ridashaikh' },
    { icon: Github, label: 'GitHub', href: 'https://github.com', handle: '@ridashaikh' },
    { icon: Twitter, label: 'Twitter', href: 'https://twitter.com', handle: '@ridashaikh' },
  ];

  return (
    <section id="contact" ref={ref} className="min-h-screen py-20 px-6 pb-32 lg:pb-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4">Let's Work Together</h2>
          <div className="w-24 h-1 bg-emerald-500" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left side - Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl md:text-3xl mb-4">Get in touch</h3>
              <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                I'm always open to discussing new projects, creative ideas, or opportunities 
                to be part of your vision. Let's create something amazing together!
              </p>
            </div>

            {/* Social links */}
            <div className="space-y-4">
              {socialLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="group flex items-center gap-4 p-4 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-emerald-500/50 transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500 group-hover:border-emerald-500 transition-all">
                      <Icon className="w-5 h-5 text-emerald-400 group-hover:text-black transition-colors" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-zinc-500">{link.label}</div>
                      <div className="text-white group-hover:text-emerald-400 transition-colors">
                        {link.handle}
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Right side - Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8"
          >
            <h3 className="text-2xl mb-6">Send a message</h3>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm text-zinc-400 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors text-white"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm text-zinc-400 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors text-white"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-zinc-400 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors text-white resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-emerald-500 text-black rounded-xl hover:bg-emerald-400 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span>Send Message</span>
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 pt-8 border-t border-zinc-800 text-center text-zinc-500"
        >
          <p>© 2026 Rida Shaikh. Crafted with care & creativity.</p>
        </motion.div>
      </div>
    </section>
  );
}

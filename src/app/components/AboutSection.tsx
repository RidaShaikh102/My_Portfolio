import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Smartphone, Palette, Zap, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const skills = [
    { name: 'Flutter', level: 95 },
    { name: 'UI/UX Design', level: 90 },
    { name: 'Firebase', level: 85 },
    { name: 'Figma', level: 92 },
  ];

  const services = [
    {
      icon: Smartphone,
      title: 'Mobile Development',
      desc: 'Building cross-platform apps with Flutter',
      color: 'emerald',
    },
    {
      icon: Palette,
      title: 'Graphic Design',
      desc: 'Creating stunning visual identities',
      color: 'cyan',
    },
    {
      icon: Zap,
      title: 'UI Implementation',
      desc: 'Pixel-perfect design to code',
      color: 'yellow',
    },
    {
      icon: Award,
      title: 'Brand Identity',
      desc: 'Complete branding solutions',
      color: 'pink',
    },
  ];

  return (
    <section id="about" ref={ref} className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4">About Me</h2>
          <div className="w-24 h-1 bg-emerald-500" />
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Large card - Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-emerald-500/50 transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1 space-y-4">
                <h3 className="text-2xl md:text-3xl">Developer & Designer</h3>
                <p className="text-zinc-400 text-lg leading-relaxed">
                  I'm a passionate <span className="text-emerald-400">Flutter developer</span> and 
                  <span className="text-emerald-400"> graphic designer</span> who loves creating 
                  beautiful digital experiences. I specialize in building cross-platform mobile apps 
                  and crafting memorable brand identities.
                </p>
                <p className="text-zinc-400 text-lg leading-relaxed">
                  My approach combines technical expertise with creative design thinking to deliver 
                  solutions that not only work flawlessly but also look stunning.
                </p>
              </div>
              <div className="w-full md:w-64 h-64 rounded-2xl overflow-hidden flex-shrink-0">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1737575655055-e3967cbefd03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzM4MjY5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Rida Shaikh"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Skills card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-emerald-500/50 transition-all duration-300"
          >
            <h3 className="text-xl mb-6">Expertise</h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-zinc-400">{skill.name}</span>
                    <span className="text-sm text-emerald-400">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                      className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Services grid */}
          {services.map((service, index) => {
            const Icon = service.icon;
            const colorClasses = {
              emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
              cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
              yellow: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
              pink: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
            }[service.color];

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-zinc-700 transition-all duration-300 group"
              >
                <div className={`w-14 h-14 rounded-2xl ${colorClasses} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl mb-2">{service.title}</h3>
                <p className="text-zinc-500 text-sm">{service.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

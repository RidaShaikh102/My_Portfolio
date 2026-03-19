import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { 
  Palette, 
  Image, 
  Share2, 
  Layers,
  Smartphone,
  Globe,
  Database,
  Layout
} from 'lucide-react';

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const categories = [
    {
      title: 'Graphic Designing',
      color: 'from-purple-600 to-pink-600',
      services: [
        { icon: Palette, title: 'Logo Design', description: 'Unique and memorable brand identities' },
        { icon: Image, title: 'Social Media Posts', description: 'Eye-catching visuals for your social platforms' },
        { icon: Share2, title: 'Branding Kits', description: 'Complete brand identity packages' },
        { icon: Layout, title: 'UI Design', description: 'Beautiful and intuitive user interfaces' },
      ],
    },
    {
      title: 'Development',
      color: 'from-blue-600 to-cyan-600',
      services: [
        { icon: Smartphone, title: 'Cross-Platform Mobile Apps', description: 'Flutter-powered iOS and Android apps' },
        { icon: Globe, title: 'Web Applications', description: 'Modern, responsive web solutions' },
        { icon: Database, title: 'Firebase Integration', description: 'Backend services and real-time databases' },
        { icon: Layers, title: 'UI Implementation', description: 'Pixel-perfect design to code conversion' },
      ],
    },
  ];

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
            What I Do
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full" />
          <p className="text-lg text-purple-200 mt-6 max-w-2xl mx-auto">
            I offer a comprehensive range of services to bring your digital vision to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + categoryIndex * 0.2 }}
              className="space-y-6"
            >
              {/* Category Header */}
              <div className={`bg-gradient-to-r ${category.color} p-6 rounded-2xl`}>
                <h3 className="text-2xl text-white">
                  {category.title}
                </h3>
              </div>

              {/* Services */}
              <div className="space-y-4">
                {category.services.map((service, serviceIndex) => {
                  const Icon = service.icon;
                  return (
                    <motion.div
                      key={serviceIndex}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ 
                        duration: 0.5, 
                        delay: 0.4 + categoryIndex * 0.2 + serviceIndex * 0.1 
                      }}
                      className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group cursor-pointer"
                    >
                      <div className="flex items-start gap-4">
                        <div className={`p-3 bg-gradient-to-r ${category.color} rounded-lg group-hover:scale-110 transition-transform`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-300 group-hover:to-blue-300 transition-all">
                            {service.title}
                          </h4>
                          <p className="text-sm text-purple-300">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

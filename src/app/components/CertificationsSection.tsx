import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Award } from 'lucide-react';

interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  image: string;
  description: string;
}

export default function CertificationsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const certifications: Certification[] = [
    {
      id: 1,
      title: 'AWS Certified Developer - Associate',
      issuer: 'Amazon Web Services',
      date: '2024',
      image: 'https://images.unsplash.com/photo-1626812858142-2ff6a827c9b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      description: 'Certified in building and deploying applications on AWS cloud platform using services like Lambda, DynamoDB, and API Gateway.',
    },
    {
      id: 2,
      title: 'Google Flutter Certified Developer',
      issuer: 'Google',
      date: '2023',
      image: 'https://images.unsplash.com/photo-1618005182386-a1e9382e4411?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      description: 'Expertise in building natively compiled mobile apps for iOS and Android using Flutter framework and Dart.',
    },
    {
      id: 3,
      title: 'UI/UX Design Professional',
      issuer: 'Interaction Design Foundation',
      date: '2024',
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76fdd3e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      description: 'Professional certification in user-centered design principles, prototyping, and user research methodologies.',
    },
  ];

  return (
    <section ref={ref} id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4 bg-gradient-to-r from-white to-emerald-300 bg-clip-text text-transparent">
            Certifications
          </h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-emerald-500/50 hover:bg-zinc-900/50 transition-all duration-300 overflow-hidden relative"
            >
              {/* Badge overlay */}
              <div className="absolute top-4 right-4 w-16 h-16 bg-emerald-500/10 border-2 border-emerald-500/30 rounded-2xl flex items-center justify-center group-hover:bg-emerald-500/20 transition-all">
                <Award className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
              </div>
              
              {/* Cert image/badge */}
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl overflow-hidden bg-zinc-800 group-hover:scale-105 transition-transform">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="text-center space-y-4">
                <h3 className="text-xl font-semibold text-white group-hover:text-emerald-400 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-emerald-400 font-medium">{cert.issuer}</p>
                <p className="text-sm text-zinc-400">{cert.date}</p>
                <p className="text-zinc-300 leading-relaxed">{cert.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


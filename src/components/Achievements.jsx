import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, FileText, Trophy, Medal, BookOpen } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn } from '../utils/animations';

const achievements = [
  {
    type: 'certification',
    title: 'AWS Certified Machine Learning - Specialty',
    organization: 'Amazon Web Services',
    credentialId: 'AWS-MLS-2024-8472',
    year: '2024',
    icon: Award,
    color: 'from-orange-500 to-amber-500',
  },
  {
    type: 'publication',
    title: 'Efficient Transformer Architectures for Edge Deployment',
    organization: 'NeurIPS 2023',
    credentialId: 'DOI: 10.48550/arXiv.2311.04521',
    year: '2023',
    icon: FileText,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    type: 'award',
    title: 'Best AI Innovation Award',
    organization: 'TechCrunch Disrupt',
    credentialId: 'First Place',
    year: '2023',
    icon: Trophy,
    color: 'from-purple-500 to-pink-500',
  },
  {
    type: 'competition',
    title: 'Kaggle Grandmaster',
    organization: 'Kaggle',
    credentialId: 'Top 0.1% globally',
    year: '2022',
    icon: Medal,
    color: 'from-emerald-500 to-teal-500',
  },
  {
    type: 'patent',
    title: 'Method for Adaptive Neural Architecture Search',
    organization: 'US Patent Office',
    credentialId: 'US 11,234,567 B2',
    year: '2023',
    icon: BookOpen,
    color: 'from-red-500 to-orange-500',
  },
  {
    type: 'certification',
    title: 'Google Cloud Professional ML Engineer',
    organization: 'Google Cloud',
    credentialId: 'GCP-PMLE-2023-1847',
    year: '2023',
    icon: Award,
    color: 'from-indigo-500 to-violet-500',
  },
];

const Achievements = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const getIconColor = (color) => {
    return `bg-gradient-to-r ${color}`;
  };

  return (
    <section id="achievements" className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent-indigo/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent-cyan/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight">
            Achievements & Recognition
          </h2>
          <p className="text-secondary max-w-xl mx-auto">
            Certifications, publications, and awards that validate expertise in AI/ML
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            
            return (
              <motion.div
                key={index}
                variants={scaleIn}
                custom={index}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className={`glass-card rounded-xl p-6 relative overflow-hidden group ${
                  index === 0 || index === 3 ? 'md:col-span-2' : ''
                }`}
              >
                {/* Gradient Border Effect */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                  <div className={`absolute inset-0 bg-gradient-to-r ${achievement.color} opacity-5`} />
                </div>

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg ${getIconColor(achievement.color)}`}>
                      <IconComponent size={24} className="text-white" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-card border border-border text-secondary">
                      {achievement.year}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-primary mb-2 line-clamp-2">
                    {achievement.title}
                  </h3>
                  <p className="text-accent-cyan text-sm font-medium mb-3">
                    {achievement.organization}
                  </p>
                  
                  {/* Credential ID */}
                  <div className="flex items-center gap-2 text-xs text-secondary">
                    <span className="font-mono bg-card px-2 py-1 rounded">
                      {achievement.credentialId}
                    </span>
                  </div>

                  {/* Type Badge */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <span className="text-xs uppercase tracking-wider text-secondary">
                      {achievement.type}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;

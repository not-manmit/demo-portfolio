import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Brain, Code, Database, Cloud, Terminal, Layers } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../utils/animations';

const skillCategories = [
  {
    name: 'Machine Learning',
    icon: Brain,
    color: 'from-violet-500 to-purple-500',
    skills: [
      'Neural Networks', 'Deep Learning', 'Ensemble Methods',
      'Transfer Learning', 'Attention Mechanisms', 'GANs',
      'Time Series Forecasting', 'Anomaly Detection'
    ],
  },
  {
    name: 'Frameworks',
    icon: Layers,
    color: 'from-blue-500 to-cyan-500',
    skills: [
      'PyTorch', 'TensorFlow', 'JAX', 'Scikit-learn',
      'Hugging Face', 'Keras', 'FastAI', 'Lightning'
    ],
  },
  {
    name: 'MLOps',
    icon: Terminal,
    color: 'from-emerald-500 to-teal-500',
    skills: [
      'Docker', 'Kubernetes', 'MLflow', 'Weights & Biases',
      'DVC', 'Airflow', 'Prefect', 'Kubeflow'
    ],
  },
  {
    name: 'Data Engineering',
    icon: Database,
    color: 'from-orange-500 to-amber-500',
    skills: [
      'Pandas', 'NumPy', 'Polars', 'SQL', 'Spark',
      'Feature Engineering', 'Data Pipelines', 'ETL'
    ],
  },
  {
    name: 'Languages',
    icon: Code,
    color: 'from-pink-500 to-rose-500',
    skills: [
      'Python', 'R', 'SQL', 'Julia', 'Bash',
      'TypeScript', 'C++'
    ],
  },
  {
    name: 'Cloud Platforms',
    icon: Cloud,
    color: 'from-indigo-500 to-blue-500',
    skills: [
      'AWS SageMaker', 'GCP Vertex AI', 'Azure ML',
      'Lambda Functions', 'BigQuery', 'S3', 'EC2'
    ],
  },
];

const Skills = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="skills" className="py-24 bg-surface relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight">
            Technical Expertise
          </h2>
          <p className="text-secondary max-w-xl mx-auto">
            A comprehensive toolkit for building end-to-end ML systems
          </p>
        </motion.div>

        {/* Proficiency Overview - Radar-style visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="glass-card rounded-2xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {skillCategories.map((category, index) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  {/* Animated Donut Ring */}
                  <div className="relative w-20 h-20 mx-auto mb-3">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="40"
                        cy="40"
                        r="36"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        className="text-card"
                      />
                      <motion.circle
                        cx="40"
                        cy="40"
                        r="36"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        fill="none"
                        strokeLinecap="round"
                        initial={{ strokeDasharray: '0 226' }}
                        whileInView={{ 
                          strokeDasharray: `${226 * (0.7 + Math.random() * 0.25)} 226` 
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: index * 0.1, ease: 'easeOut' }}
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#6366F1" />
                          <stop offset="100%" stopColor="#06B6D4" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <category.icon size={20} className="text-secondary" />
                    </div>
                  </div>
                  <span className="text-xs text-secondary">{category.name.split(' ')[0]}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Skill Categories */}
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            
            return (
              <motion.div
                key={category.name}
                variants={fadeInUp}
                custom={index}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="glass-card rounded-xl p-6 group"
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2.5 rounded-lg bg-gradient-to-r ${category.color}`}>
                    <IconComponent size={20} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-primary">
                    {category.name}
                  </h3>
                </div>

                {/* Skills Grid */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)'
                      }}
                      className="px-3 py-1.5 text-sm rounded-lg bg-card border border-border text-secondary hover:text-primary hover:border-accent-indigo/50 transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

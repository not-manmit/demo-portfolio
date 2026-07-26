import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { fadeInUp, staggerContainer, slideInLeft, slideInRight } from '../utils/animations';

const experiences = [
  {
    company: 'TechCorp AI Labs',
    role: 'Senior Machine Learning Engineer',
    period: '2022 - Present',
    current: true,
    achievements: [
      'Led development of real-time recommendation engine serving 10M+ daily users',
      'Reduced model inference latency by 65% through optimization and quantization',
      'Architected MLOps pipeline reducing deployment time from weeks to hours',
      'Mentored team of 5 junior ML engineers',
    ],
    tech: ['PyTorch', 'Kubernetes', 'AWS SageMaker', 'MLflow'],
  },
  {
    company: 'DataDriven Inc.',
    role: 'Machine Learning Engineer',
    period: '2019 - 2022',
    current: false,
    achievements: [
      'Built computer vision system for quality control with 99.5% accuracy',
      'Implemented NLP pipeline for automated document classification',
      'Deployed 12 production models across cloud and edge environments',
      'Collaborated with product teams to define ML strategy',
    ],
    tech: ['TensorFlow', 'Docker', 'GCP', 'OpenCV'],
  },
  {
    company: 'StartupAI',
    role: 'Junior Data Scientist',
    period: '2017 - 2019',
    current: false,
    achievements: [
      'Developed predictive maintenance models reducing downtime by 40%',
      'Created data pipelines processing 1TB+ daily',
      'Built dashboards for real-time model monitoring',
      'Published 2 papers on ensemble methods',
    ],
    tech: ['Scikit-learn', 'Python', 'SQL', 'Tableau'],
  },
  {
    company: 'Research Lab',
    role: 'ML Research Intern',
    period: '2016 - 2017',
    current: false,
    achievements: [
      'Researched novel architectures for sequence modeling',
      'Contributed to open-source deep learning frameworks',
      'Co-authored paper accepted at NeurIPS workshop',
    ],
    tech: ['PyTorch', 'LaTeX', 'Git', 'Linux'],
  },
];

const Experience = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="experience" className="py-24 bg-background relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight">
            Experience
          </h2>
          <p className="text-secondary max-w-xl mx-auto">
            A timeline of my professional journey in machine learning and AI
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={ref} className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-indigo via-accent-cyan to-border transform md:-translate-x-1/2" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={staggerContainer}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
                    className={`w-4 h-4 rounded-full border-2 ${
                      exp.current
                        ? 'bg-accent-indigo border-accent-cyan shadow-lg shadow-accent-indigo/50'
                        : 'bg-card border-border'
                    }`}
                  />
                </div>

                {/* Content Card */}
                <motion.div
                  variants={index % 2 === 0 ? slideInLeft : slideInRight}
                  className={`ml-8 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                  }`}
                >
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className={`glass-card rounded-xl p-6 ${
                      exp.current ? 'border-accent-indigo/30' : ''
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-primary mb-1">
                          {exp.role}
                        </h3>
                        <p className="text-accent-cyan font-medium">{exp.company}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        exp.current
                          ? 'bg-accent-indigo/20 text-accent-indigo'
                          : 'bg-card text-secondary'
                      }`}>
                        {exp.period}
                      </span>
                    </div>

                    {/* Achievements */}
                    <ul className="space-y-2 mb-4">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-secondary">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-cyan flex-shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs rounded-md bg-card border border-border text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

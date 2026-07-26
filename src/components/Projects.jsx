import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { fadeInUp, staggerContainer, cardHover } from '../utils/animations';

const categories = ['All', 'Computer Vision', 'NLP', 'MLOps', 'Reinforcement Learning'];

const projects = [
  {
    id: 1,
    name: 'VisionFlow',
    description: 'Real-time object detection and tracking system for industrial automation',
    category: 'Computer Vision',
    featured: true,
    metrics: { accuracy: '99.5%', latency: '<50ms', throughput: '1000 FPS' },
    tech: ['PyTorch', 'TensorRT', 'OpenCV', 'Kubernetes'],
    links: { demo: '#', github: '#' },
    gradient: 'from-violet-600 to-indigo-600',
  },
  {
    id: 2,
    name: 'NeuralTranslate',
    description: 'Transformer-based multilingual translation with context awareness',
    category: 'NLP',
    featured: false,
    metrics: { bleu: '45.2', languages: '24', latency: '<100ms' },
    tech: ['Transformers', 'Fairseq', 'ONNX', 'FastAPI'],
    links: { demo: '#', github: '#' },
    gradient: 'from-blue-600 to-cyan-600',
  },
  {
    id: 3,
    name: 'AutoML Pipeline',
    description: 'End-to-end automated machine learning platform with hyperparameter optimization',
    category: 'MLOps',
    featured: false,
    metrics: { models: '500+', time: '-80%', accuracy: '+15%' },
    tech: ['MLflow', 'Optuna', 'Ray', 'Docker'],
    links: { demo: '#', github: '#' },
    gradient: 'from-emerald-600 to-teal-600',
  },
  {
    id: 4,
    name: 'DeepRL Navigator',
    description: 'Autonomous navigation using deep reinforcement learning in dynamic environments',
    category: 'Reinforcement Learning',
    featured: false,
    metrics: { success: '94%', episodes: '10K', reward: '+2500' },
    tech: ['Stable Baselines3', 'Gym', 'PyTorch', 'ROS'],
    links: { demo: '#', github: '#' },
    gradient: 'from-orange-600 to-red-600',
  },
  {
    id: 5,
    name: 'SentimentAI',
    description: 'Fine-grained sentiment analysis for social media monitoring at scale',
    category: 'NLP',
    featured: false,
    metrics: { f1: '0.92', volume: '1M/day', latency: '<30ms' },
    tech: ['BERT', 'Hugging Face', 'Redis', 'Kafka'],
    links: { demo: '#', github: '#' },
    gradient: 'from-pink-600 to-rose-600',
  },
  {
    id: 6,
    name: 'DefectDetect',
    description: 'Visual inspection system for manufacturing quality control',
    category: 'Computer Vision',
    featured: false,
    metrics: { precision: '99.8%', recall: '99.3%', roi: '340%' },
    tech: ['YOLOv8', 'TensorFlow', 'Edge TPU', 'MQTT'],
    links: { demo: '#', github: '#' },
    gradient: 'from-purple-600 to-pink-600',
  },
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  const featuredProject = projects.find(p => p.featured);
  const regularProjects = filteredProjects.filter(p => !p.featured);

  return (
    <section id="projects" className="py-24 bg-surface relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight">
            Featured Projects
          </h2>
          <p className="text-secondary max-w-xl mx-auto mb-8">
            A selection of ML systems that have delivered measurable impact
          </p>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-accent-indigo to-accent-cyan text-white'
                    : 'bg-card text-secondary hover:text-primary border border-border'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Featured Project */}
        <AnimatePresence mode="wait">
          {featuredProject && activeCategory === 'All' && (
            <motion.div
              ref={ref}
              key="featured"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16"
            >
              <motion.div
                variants={cardHover}
                initial="rest"
                whileHover="hover"
                className="glass-card rounded-2xl overflow-hidden"
              >
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Thumbnail Area */}
                  <div className={`relative h-64 lg:h-auto bg-gradient-to-br ${featuredProject.gradient}`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white p-8">
                        <h3 className="text-3xl font-bold mb-2">{featuredProject.name}</h3>
                        <p className="opacity-80">{featuredProject.category}</p>
                      </div>
                    </div>
                    {/* Abstract pattern overlay */}
                    <div className="absolute inset-0 opacity-20" style={{
                      backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)'
                    }} />
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent-indigo/20 text-accent-indigo">
                        Featured
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-card text-secondary">
                        {featuredProject.category}
                      </span>
                    </div>

                    <p className="text-secondary mb-6 leading-relaxed">
                      {featuredProject.description}
                    </p>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {Object.entries(featuredProject.metrics).map(([key, value]) => (
                        <div key={key} className="text-center p-3 rounded-lg bg-card/50">
                          <div className="text-lg font-bold gradient-text">{value}</div>
                          <div className="text-xs text-secondary uppercase">{key}</div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {featuredProject.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs rounded-md bg-card border border-border text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-3">
                      <motion.a
                        href={featuredProject.links.demo}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent-indigo to-accent-cyan text-white text-sm font-medium rounded-lg"
                      >
                        Live Demo
                        <ExternalLink size={16} />
                      </motion.a>
                      <motion.a
                        href={featuredProject.links.github}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-card border border-border text-secondary hover:text-primary text-sm font-medium rounded-lg transition-colors"
                      >
                        <Github size={16} />
                        Code
                      </motion.a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Project Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {regularProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  variants={cardHover}
                  initial="rest"
                  whileHover="hover"
                  className="glass-card rounded-xl overflow-hidden h-full flex flex-col"
                >
                  {/* Card Header with Gradient */}
                  <div className={`h-32 bg-gradient-to-br ${project.gradient} relative`}>
                    <div className="absolute top-4 left-4">
                      <span className="px-2 py-1 rounded-md bg-black/30 backdrop-blur text-white text-xs font-medium">
                        {project.category}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <h3 className="text-xl font-bold text-white">{project.name}</h3>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-secondary text-sm mb-4 flex-1">
                      {project.description}
                    </p>

                    {/* Mini Metrics */}
                    <div className="flex gap-3 mb-4">
                      {Object.entries(project.metrics).slice(0, 2).map(([key, value]) => (
                        <div key={key} className="flex-1 text-center p-2 rounded bg-card/50">
                          <div className="text-sm font-bold text-primary">{value}</div>
                          <div className="text-xs text-secondary uppercase">{key}</div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-xs rounded bg-card border border-border text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-2 pt-4 border-t border-border">
                      <motion.a
                        href={project.links.demo}
                        whileHover={{ x: 2 }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent-cyan hover:text-accent-indigo transition-colors"
                      >
                        Demo
                        <ArrowUpRight size={12} />
                      </motion.a>
                      <motion.a
                        href={project.links.github}
                        whileHover={{ x: 2 }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-secondary hover:text-primary transition-colors"
                      >
                        <Github size={12} />
                        Code
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;

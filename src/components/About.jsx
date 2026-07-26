import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { fadeInUp, staggerContainer, scaleIn } from '../utils/animations';

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const stats = [
    { value: '8+', label: 'Years Experience' },
    { value: '50+', label: 'Projects Deployed' },
    { value: '15+', label: 'Models in Production' },
    { value: '99.2%', label: 'Average Accuracy' },
  ];

  return (
    <section id="about" className="py-24 bg-surface relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #8888AA 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Text Content */}
          <motion.div variants={fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 tracking-tight">
              About Me
            </h2>
            
            <div className="space-y-4 text-secondary leading-relaxed">
              <p>
                I'm a Machine Learning Engineer with a passion for transforming complex data into 
                actionable intelligence. My journey began with a fascination for pattern recognition 
                and has evolved into building production-scale AI systems that solve real-world problems.
              </p>
              <p>
                My approach combines rigorous mathematical foundations with practical engineering 
                principles. I believe that the best ML solutions emerge from a deep understanding 
                of both the data and the business context.
              </p>
              <p>
                Currently, I focus on <span className="text-accent-cyan">deep learning architectures</span>,{' '}
                <span className="text-accent-indigo">MLOps pipelines</span>, and creating systems 
                that are not only accurate but also interpretable, scalable, and maintainable.
              </p>
            </div>

            {/* Stats Grid */}
            <motion.div 
              variants={staggerContainer}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={scaleIn}
                  className="text-center p-4 rounded-lg bg-card/50 border border-border"
                >
                  <div className="text-2xl sm:text-3xl font-bold gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-secondary uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Visual Element - Stylized Code Block */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="glass-card rounded-xl overflow-hidden">
              {/* Terminal Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-card border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-4 text-xs text-secondary font-mono">model_architecture.py</span>
              </div>
              
              {/* Code Content */}
              <div className="p-6 font-mono text-sm overflow-x-auto">
                <pre className="text-secondary">
                  <code>
                    <span className="text-accent-indigo">class</span>{' '}
                    <span className="text-primary">IntelligentSystem</span>:
                    {'\n'}
                    {'    '}
                    <span className="text-accent-cyan">def</span>{' '}
                    <span className="text-accent-indigo">__init__</span>(self):
                    {'\n'}
                    {'        '}self.data_pipeline = <span className="text-accent-cyan">ETL</span>()
                    {'\n'}
                    {'        '}self.model = <span className="text-accent-cyan">Transformer</span>()
                    {'\n'}
                    {'        '}self.metrics = <span className="text-accent-cyan">MLOps</span>()
                    {'\n\n'}
                    {'    '}
                    <span className="text-accent-cyan">def</span>{' '}
                    <span className="text-accent-indigo">transform</span>(self, data):
                    {'\n'}
                    {'        '}<span className="text-secondary"># Extract insights</span>
                    {'\n'}
                    {'        '}features = self.data_pipeline.<span className="text-accent-indigo">extract</span>(data)
                    {'\n'}
                    {'        '}predictions = self.model.<span className="text-accent-indigo">forward</span>(features)
                    {'\n'}
                    {'        '}<span className="text-accent-amber">return</span> self.<span className="text-accent-indigo">decide</span>(predictions)
                    {'\n\n'}
                    {'    '}
                    <span className="text-accent-cyan">def</span>{' '}
                    <span className="text-accent-indigo">decide</span>(self, predictions):
                    {'\n'}
                    {'        '}<span className="text-secondary"># Business logic layer</span>
                    {'\n'}
                    {'        '}<span className="text-accent-amber">return</span> <span className="text-accent-cyan">ActionableInsights</span>(predictions)
                  </code>
                </pre>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-accent-indigo/20 rounded-full" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-accent-cyan/20 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

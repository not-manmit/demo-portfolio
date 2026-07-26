import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, ChevronDown } from 'lucide-react';
import ParticleField from './ui/ParticleField';
import { characterReveal, fadeInUp, staggerContainer } from '../utils/animations';
import { useMousePosition } from '../hooks/useMousePosition';

const Hero = () => {
  const mouseRef = useMousePosition();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  
  const title = "Building Intelligent Systems That Transform Data Into Decisions";
  const words = title.split(' ');

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* WebGL Particle Background */}
      <div className="absolute inset-0">
        <ParticleField mouseRef={mouseRef} />
      </div>

      {/* Gradient Mesh Overlay */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-indigo/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-cyan/20 rounded-full blur-3xl animate-pulse-slow delay-1000" />
      </div>

      {/* Mouse Spotlight Effect */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${mouseRef.current?.x || 0}px ${mouseRef.current?.y || 0}px, rgba(99, 102, 241, 0.06), transparent 40%)`
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            ref={ref}
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="text-left"
          >
            {/* Tagline */}
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-card border border-border text-sm text-secondary"
            >
              <span className="w-2 h-2 bg-accent-cyan rounded-full animate-pulse" />
              Available for collaborations
            </motion.div>

            {/* Main Title */}
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight tracking-tight mb-6"
            >
              {words.map((word, wordIndex) => (
                <span key={wordIndex} className="inline-block mr-2">
                  {word.split('').map((char, charIndex) => (
                    <motion.span
                      key={`${wordIndex}-${charIndex}`}
                      custom={wordIndex * 10 + charIndex}
                      variants={characterReveal}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              ))}
            </motion.h1>

            {/* Subtitle with gradient */}
            <motion.p
              variants={fadeInUp}
              className="text-xl sm:text-2xl text-secondary mb-8 max-w-2xl"
            >
              Specializing in{' '}
              <span className="gradient-text font-semibold">
                Machine Learning
              </span>{' '}
              and{' '}
              <span className="gradient-text font-semibold">
                Deep Learning
              </span>{' '}
              solutions that drive measurable business impact.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-indigo to-accent-cyan text-white font-semibold rounded-lg shadow-lg shadow-accent-indigo/25 transition-all duration-300 hover:shadow-accent-indigo/40"
              >
                View Projects
                <ArrowRight 
                  size={20} 
                  className="transition-transform group-hover:translate-x-1" 
                />
              </motion.a>
              
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border border-border text-primary font-semibold rounded-lg hover:bg-card transition-all duration-300"
              >
                Get in Touch
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Side - Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:block relative h-[500px]"
          >
            {/* Abstract geometric composition */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-80 h-80">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 border border-accent-indigo/20 rounded-full"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-8 border border-accent-cyan/20 rounded-full"
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-16 border border-border rounded-full"
                />
                
                {/* Floating data points */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-3 h-3 bg-gradient-to-r from-accent-indigo to-accent-cyan rounded-full"
                    style={{
                      top: `${50 + 40 * Math.sin((i / 8) * Math.PI * 2)}%`,
                      left: `${50 + 40 * Math.cos((i / 8) * Math.PI * 2)}%`,
                    }}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.6, 1, 0.6],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-secondary hover:text-primary transition-colors"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown size={20} />
        </motion.a>
      </motion.div>
    </section>
  );
};

export default Hero;

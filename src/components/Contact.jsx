import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Send, CheckCircle, Loader2 } from 'lucide-react';
import { fadeInUp } from '../utils/animations';

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
    setFormState({ name: '', email: '', subject: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormState(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-accent-indigo/10 to-accent-cyan/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight">
            Let's Build Something Intelligent Together
          </h2>
          <p className="text-secondary max-w-xl mx-auto">
            Interested in collaborating on an AI/ML project? Have a question about my work? 
            I'd love to hear from you.
          </p>
        </motion.div>

        <div className="glass-card rounded-2xl p-8 md:p-12">
          {submitted ? (
            /* Success State */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-accent-indigo to-accent-cyan flex items-center justify-center">
                <CheckCircle size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-2">
                Message Sent!
              </h3>
              <p className="text-secondary">
                Thank you for reaching out. I'll get back to you within 24-48 hours.
              </p>
            </motion.div>
          ) : (
            /* Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Name Field */}
                <motion.div
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="relative"
                >
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    className="peer w-full px-4 py-3 bg-card border border-border rounded-lg text-primary placeholder-transparent focus:outline-none focus:border-accent-indigo focus:ring-1 focus:ring-accent-indigo transition-colors"
                    placeholder="Name"
                  />
                  <label className="absolute left-4 top-3 text-secondary text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-xs pointer-events-none">
                    Your Name
                  </label>
                </motion.div>

                {/* Email Field */}
                <motion.div
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={1}
                  className="relative"
                >
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    className="peer w-full px-4 py-3 bg-card border border-border rounded-lg text-primary placeholder-transparent focus:outline-none focus:border-accent-indigo focus:ring-1 focus:ring-accent-indigo transition-colors"
                    placeholder="Email"
                  />
                  <label className="absolute left-4 top-3 text-secondary text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-xs pointer-events-none">
                    Email Address
                  </label>
                </motion.div>
              </div>

              {/* Subject Field */}
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={2}
                className="relative"
              >
                <input
                  type="text"
                  name="subject"
                  value={formState.subject}
                  onChange={handleChange}
                  required
                  className="peer w-full px-4 py-3 bg-card border border-border rounded-lg text-primary placeholder-transparent focus:outline-none focus:border-accent-indigo focus:ring-1 focus:ring-accent-indigo transition-colors"
                  placeholder="Subject"
                />
                <label className="absolute left-4 top-3 text-secondary text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-xs pointer-events-none">
                  Subject
                </label>
              </motion.div>

              {/* Message Field */}
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={3}
                className="relative"
              >
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="peer w-full px-4 py-3 bg-card border border-border rounded-lg text-primary placeholder-transparent focus:outline-none focus:border-accent-indigo focus:ring-1 focus:ring-accent-indigo transition-colors resize-none"
                  placeholder="Message"
                />
                <label className="absolute left-4 top-3 text-secondary text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-xs pointer-events-none">
                  Your Message
                </label>
              </motion.div>

              {/* Submit Button */}
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={4}
              >
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-indigo to-accent-cyan text-white font-semibold rounded-lg shadow-lg shadow-accent-indigo/25 hover:shadow-accent-indigo/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Mail size={20} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </motion.div>
            </form>
          )}

          {/* Social Proof */}
          {!submitted && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8 pt-8 border-t border-border text-center"
            >
              <p className="text-sm text-secondary">
                <span className="font-bold text-primary">50+</span> successful collaborations ·{' '}
                <span className="font-bold text-primary">Average response time: &lt;24h</span>
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;

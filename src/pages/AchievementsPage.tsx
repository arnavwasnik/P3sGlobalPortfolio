import { motion } from 'framer-motion';
import Achievements from '@/components/Achievements';

const AchievementsPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-16"
    >
      <div className="section-padding bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="heading-section text-primary mb-6">Our Achievements</h1>
            <p className="text-lead max-w-3xl mx-auto">
              Discover the measurable impact we've delivered for our clients across various industries.
            </p>
          </motion.div>
        </div>
      </div>
      <Achievements />
    </motion.div>
  );
};

export default AchievementsPage;
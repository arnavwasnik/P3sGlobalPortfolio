import { motion } from 'framer-motion';
import About from '@/components/About';
import Team from '@/components/Team';
import Companies from '@/components/Companies';
import CompetitiveAnalysis from '@/components/CompetitiveAnalysis';
import RevenueModel from '@/components/RevenueModel';
import ScalingStrategy from '@/components/ScalingStrategy';
import AskUtilization from '@/components/AskUtilization';

const AboutPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-16"
    >
      <div className="section-padding bg-gradient-to-br from-primary/5 to-accent/10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="heading-section text-primary mb-6">About P3S Global</h1>
            <p className="text-lead max-w-3xl mx-auto">
              Learn about our story, team, and strategic approach to empowering Indian brands globally.
            </p>
          </motion.div>
        </div>
      </div>
      <About />
      <Team />
      <Companies />
      <CompetitiveAnalysis />
      <RevenueModel />
      <ScalingStrategy />
      <AskUtilization />
    </motion.div>
  );
};

export default AboutPage;
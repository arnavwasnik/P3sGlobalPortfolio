import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import Challenges from '@/components/Challenges';
import Solutions from '@/components/Solutions';
import MissionVision from '@/components/MissionVision';

const HomePage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      <Hero />
      <Challenges />
      <Solutions />
      <MissionVision />
    </motion.div>
  );
};

export default HomePage;
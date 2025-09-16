import { motion } from 'framer-motion';
import { Target, Eye } from 'lucide-react';

const MissionVision = () => {
  return (
    <section id="mission-vision" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading-section text-primary">Our Mission & Vision</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="card-professional p-8 text-center group hover:scale-105 transition-all duration-300"
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Target className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h3 className="heading-card text-primary mb-4">Mission</h3>
            <p className="text-foreground/80 leading-relaxed">
              To be the trusted consulting firm empowering businesses with innovative, 
              technology-driven solutions for domestic and international market growth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="card-professional p-8 text-center group hover:scale-105 transition-all duration-300"
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                <Eye className="h-8 w-8 text-accent" />
              </div>
            </div>
            <h3 className="heading-card text-accent mb-4">Vision</h3>
            <p className="text-foreground/80 leading-relaxed">
              Empowering Indian brands to conquer global markets through strategic consulting 
              and innovative business solutions.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
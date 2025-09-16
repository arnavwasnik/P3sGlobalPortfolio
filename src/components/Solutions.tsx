import { motion } from 'framer-motion';
import { CheckCircle, Globe, Zap, TrendingUp } from 'lucide-react';

const Solutions = () => {
  const solutions = [
    {
      icon: <CheckCircle className="h-6 w-6 text-accent" />,
      text: "Comprehensive consulting services for Indian manufacturers."
    },
    {
      icon: <Globe className="h-6 w-6 text-accent" />,
      text: "Distribution, RTM, and international buyer connections."
    },
    {
      icon: <Zap className="h-6 w-6 text-accent" />,
      text: "Leverage technology for efficient, scalable solutions."
    }
  ];

  return (
    <section id="solutions" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-section text-primary mb-6">Solutions & Outcomes</h2>
            <p className="text-lead text-foreground/80 mb-8">
              P3S Global provides end-to-end consulting services, from market research and digital marketing 
              to distribution and international partnerships.
            </p>

            <div className="space-y-6 mb-8">
              {solutions.map((solution, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4"
                >
                  <div className="flex-shrink-0 p-2 rounded-full bg-accent/10">
                    {solution.icon}
                  </div>
                  <p className="text-foreground/80 text-lg">{solution.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="card-professional p-8"
          >
            <div className="flex items-center mb-6">
              <TrendingUp className="h-8 w-8 text-accent mr-3" />
              <h3 className="heading-card text-primary">Outcome</h3>
            </div>
            <p className="text-lead text-foreground/80 leading-relaxed">
              Enhanced market presence, optimized operations, and increased sales for clients across 
              domestic and international markets.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-accent">+187%</div>
                <div className="text-sm text-foreground/70">Productivity</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">+359%</div>
                <div className="text-sm text-foreground/70">Sales Growth</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">100%</div>
                <div className="text-sm text-foreground/70">Visibility</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
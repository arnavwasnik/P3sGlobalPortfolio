import { motion } from 'framer-motion';
import { AlertTriangle, TrendingDown, Network, Target } from 'lucide-react';

const Challenges = () => {
  const challenges = [
    {
      icon: <TrendingDown className="h-8 w-8 text-destructive" />,
      title: "Limited Digital Marketing Expertise",
      description: "Many Indian brands lack the expertise to effectively market their products in the digital landscape."
    },
    {
      icon: <Network className="h-8 w-8 text-destructive" />,
      title: "Restricted International Market Access",
      description: "Limited access to international markets and global distribution networks."
    },
    {
      icon: <AlertTriangle className="h-8 w-8 text-destructive" />,
      title: "Inefficient Distribution Networks",
      description: "Outdated distribution strategies that don't leverage modern technology and data."
    },
    {
      icon: <Target className="h-8 w-8 text-destructive" />,
      title: "Lack of KPI Clarity",
      description: "Unclear KPIs, poor merchandising quality, and insufficient consumer education."
    }
  ];

  return (
    <section id="challenges" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading-section text-primary">Key Challenges</h2>
          <p className="text-lead text-foreground/80 max-w-3xl mx-auto">
            Indian businesses face numerous obstacles in their journey to global expansion and market dominance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {challenges.map((challenge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card-professional text-center group hover:scale-105 transition-all duration-300"
            >
              <div className="flex justify-center mb-4">
                <div className="p-3 rounded-full bg-destructive/10 group-hover:bg-destructive/20 transition-colors">
                  {challenge.icon}
                </div>
              </div>
              <h3 className="heading-card text-primary mb-3">{challenge.title}</h3>
              <p className="text-foreground/70 text-sm leading-relaxed">{challenge.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Challenges;
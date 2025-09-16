import { motion } from 'framer-motion';
import { Users, Search, DollarSign } from 'lucide-react';

const ScalingStrategy = () => {
  const strategies = [
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Influencer Partnerships",
      description: "Building strategic alliances with industry leaders and thought leaders to expand market reach",
      timeline: "Q1-Q2 2025"
    },
    {
      icon: <Search className="h-8 w-8 text-accent" />,
      title: "Digital Marketing Focus",
      description: "Comprehensive SEO, social media, and PPC campaigns to increase brand visibility and lead generation",
      timeline: "Ongoing"
    },
    {
      icon: <DollarSign className="h-8 w-8 text-primary" />,
      title: "Affordable Pricing",
      description: "Competitive pricing strategies to make high-quality consulting accessible to SMEs and growing businesses",
      timeline: "Implemented"
    }
  ];

  return (
    <section id="scaling-strategy" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading-section text-primary">Scaling Strategy</h2>
          <p className="text-lead text-foreground/80 max-w-3xl mx-auto">
            Strategic initiatives to accelerate growth and market penetration
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {strategies.map((strategy, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card-professional text-center group hover:scale-105 transition-all duration-300"
            >
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  {strategy.icon}
                </div>
              </div>
              
              <h3 className="heading-card text-primary mb-4">{strategy.title}</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">{strategy.description}</p>
              
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
                  {strategy.timeline}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Implementation Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 card-professional p-8"
        >
          <h3 className="heading-card text-primary text-center mb-8">Growth Milestones</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-6 bg-primary/5 rounded-xl">
              <div className="text-3xl font-bold text-primary mb-2">Year 1</div>
              <div className="text-lg font-semibold text-accent mb-2">₹2 Crores</div>
              <div className="text-sm text-foreground/70">Revenue Target</div>
            </div>
            <div className="p-6 bg-accent/5 rounded-xl">
              <div className="text-3xl font-bold text-primary mb-2">Year 3</div>
              <div className="text-lg font-semibold text-accent mb-2">₹8 Crores</div>
              <div className="text-sm text-foreground/70">Revenue Target</div>
            </div>
            <div className="p-6 bg-primary/5 rounded-xl">
              <div className="text-3xl font-bold text-primary mb-2">Year 5</div>
              <div className="text-lg font-semibold text-accent mb-2">₹20 Crores</div>
              <div className="text-sm text-foreground/70">Revenue Target</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ScalingStrategy;
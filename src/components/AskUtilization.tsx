import { motion } from 'framer-motion';

import { IndianRupee, Calendar, Target } from 'lucide-react';

const AskUtilization = () => {
  const allocation = [
    {
      category: "Innovate New Strategies",
      amount: 15,
      percentage: 75,
      duration: "10/08/2024 – 31/12/2025",
      description: "Research and development of innovative consulting methodologies"
    },
    {
      category: "Platform Development", 
      amount: 5,
      percentage: 25,
      duration: "01/10/2024 – 10/12/2025",
      description: "Technology platform and digital infrastructure development"
    }
  ];

  return (
    <section id="ask-utilization" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading-section text-primary">Ask & Utilization</h2>
          <p className="text-lead text-foreground/80 max-w-3xl mx-auto">
            Strategic fund allocation for maximum impact and growth acceleration
          </p>
        </motion.div>

        {/* Total Grant Amount */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="card-professional p-8 text-center mb-12"
        >
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-accent/10">
              <IndianRupee className="h-12 w-12 text-accent" />
            </div>
          </div>
          <h3 className="heading-card text-primary mb-4">Total Grant Request</h3>
          <div className="text-5xl font-bold text-accent mb-2">₹20 Lakhs</div>
          <p className="text-foreground/70">Strategic investment for business acceleration</p>
        </motion.div>

        {/* Allocation Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {allocation.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="card-professional p-8"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="heading-card text-primary">{item.category}</h3>
                <span className="text-2xl font-bold text-accent">₹{item.amount}L</span>
              </div>
              
              <div className="mb-4">
                <div className="w-full bg-muted rounded-full h-3 mb-2">
                  <div className="bg-accent h-3 rounded-full transition-all duration-300" style={{width: `${item.percentage}%`}}></div>
                </div>
                <div className="flex justify-between text-sm text-foreground/70">
                  <span>{item.percentage}% of total</span>
                  <span>₹{item.amount} Lakhs</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 text-accent mr-2" />
                  <span className="text-sm text-foreground/70">{item.duration}</span>
                </div>
                <p className="text-foreground/80 text-sm leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ROI Projection */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="card-professional p-8 text-center"
        >
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-primary/10">
              <Target className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h3 className="heading-card text-primary mb-6">Expected ROI</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-accent/5 rounded-xl">
              <div className="text-2xl font-bold text-accent mb-2">5x</div>
              <div className="text-sm text-foreground/70">Return on Investment</div>
            </div>
            <div className="p-4 bg-primary/5 rounded-xl">
              <div className="text-2xl font-bold text-primary mb-2">18 months</div>
              <div className="text-sm text-foreground/70">Payback Period</div>
            </div>
            <div className="p-4 bg-accent/5 rounded-xl">
              <div className="text-2xl font-bold text-accent mb-2">₹1 Crore</div>
              <div className="text-sm text-foreground/70">Projected Revenue (Year 1)</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AskUtilization;
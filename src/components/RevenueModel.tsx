import { motion } from 'framer-motion';
import { DollarSign, Calendar } from 'lucide-react';

const RevenueModel = () => {
  const revenueStreams = [
    {
      icon: <DollarSign className="h-8 w-8 text-accent" />,
      title: "Project-Based Fees",
      description: "Customized pricing for specific consulting projects and deliverables",
      features: ["Market research projects", "Digital marketing campaigns", "Distribution setup", "International expansion"]
    },
    {
      icon: <Calendar className="h-8 w-8 text-primary" />,
      title: "Retainer Agreements",
      description: "Ongoing consulting services with monthly or quarterly retainer fees",
      features: ["Continuous advisory", "Monthly strategy reviews", "Performance monitoring", "24/7 support access"]
    }
  ];

  return (
    <section id="revenue-model" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading-section text-primary">Revenue Model</h2>
          <p className="text-lead text-foreground/80 max-w-3xl mx-auto">
            Flexible pricing structures designed to accommodate different client needs and project scales
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {revenueStreams.map((stream, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="card-professional p-8 group hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors mr-4">
                  {stream.icon}
                </div>
                <h3 className="heading-card text-primary">{stream.title}</h3>
              </div>
              
              <p className="text-foreground/80 mb-6 leading-relaxed">
                {stream.description}
              </p>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-primary mb-3">Key Features:</h4>
                {stream.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center">
                    <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                    <span className="text-foreground/70">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RevenueModel;
import { motion } from 'framer-motion';
import { Brain, BarChart3, Cpu, Users } from 'lucide-react';

const ValueProposition = () => {
  const propositions = [
    {
      icon: <Brain className="h-8 w-8 text-primary" />,
      title: "Deep Industry Knowledge & Global Network",
      description: "22+ years of FMCG/Retail expertise with extensive international connections"
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-primary" />,
      title: "Data-Driven Approach",
      description: "Advanced analytics and KPI-focused strategies for measurable results"
    },
    {
      icon: <Cpu className="h-8 w-8 text-primary" />,
      title: "Technology Platform",
      description: "Cutting-edge tools and platforms for scalable business solutions"
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Client-Centric Focus",
      description: "Tailored solutions designed around each client's unique needs and goals"
    }
  ];

  return (
    <section id="value-proposition" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading-section text-primary">Unique Value Proposition</h2>
          <p className="text-lead text-foreground/80 max-w-3xl mx-auto">
            What sets P3S Global apart in the competitive consulting landscape
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {propositions.map((prop, index) => (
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
                  {prop.icon}
                </div>
              </div>
              <h3 className="heading-card text-primary mb-4">{prop.title}</h3>
              <p className="text-foreground/70 leading-relaxed">{prop.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
import { TrendingUp, Package, BarChart3, Users, Target, Lightbulb } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: TrendingUp,
      title: 'Digital Marketing',
      description: 'Comprehensive digital marketing strategies to enhance online presence and reach.',
      bullets: [
        'SEO & SEM optimization',
        'Social media marketing',
        'Content marketing strategy',
        'PPC campaign management'
      ]
    },
    {
      icon: BarChart3,
      title: 'Market Research & Analysis',
      description: 'Data-driven market insights to inform strategic business decisions.',
      bullets: [
        'Consumer behavior analysis',
        'Competitive landscape study',
        'Market opportunity assessment',
        'Trend analysis and forecasting'
      ]
    },
    {
      icon: Package,
      title: 'Distribution & RTM Solutions',
      description: 'Optimize distribution networks and route-to-market strategies for maximum efficiency.',
      bullets: [
        'Distribution network design',
        'Channel partner development',
        'Supply chain optimization',
        'RTM strategy implementation'
      ]
    },
    {
      icon: Lightbulb,
      title: 'Design Services',
      description: 'Creative design solutions for branding, packaging, and marketing materials.',
      bullets: [
        'Brand identity development',
        'Packaging design',
        'Marketing collateral',
        'Digital asset creation'
      ]
    },
    {
      icon: Target,
      title: 'International Market Expansion',
      description: 'Strategic guidance for entering and succeeding in global markets.',
      bullets: [
        'Market entry strategies',
        'International partnerships',
        'Regulatory compliance',
        'Cross-cultural adaptation'
      ]
    },
    {
      icon: Users,
      title: 'Training & Development',
      description: 'Comprehensive training programs to enhance team capabilities and performance.',
      bullets: [
        'Leadership development',
        'Sales skills training',
        'Digital literacy programs',
        'Soft skills enhancement'
      ]
    }
  ];

  return (
    <section id="services" className="section-padding">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={service.title} 
                className={`card-professional group transition-all duration-300 hover:scale-105 fade-in-delay-${Math.min(index % 3 + 1, 3)}`}
              >
                <div className="flex items-center mb-6">
                  <div 
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 border border-accent/30"
                    style={{ background: 'var(--gradient-shine)' }}
                  >
                    <Icon className="h-6 w-6 text-primary-dark" />
                  </div>
                  <h3 className="heading-card ml-4 mb-0 text-primary">{service.title}</h3>
                </div>
                
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.bullets.map((bullet, bulletIndex) => (
                    <li key={bulletIndex} className="text-sm text-foreground/70 flex items-start">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-6 border-t border-border/50">
                  <button className="text-primary font-medium text-sm hover:text-primary/80 transition-colors group-hover:translate-x-1 transform duration-200">
                    Learn More →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Area of Expertise */}
        <div className="mt-20 text-center fade-in">
          <h3 className="text-2xl font-bold mb-8 text-primary">Areas of Expertise</h3>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {['FMCG', 'Retail', 'Modern Trade', 'Telecom', 'Beverages', 'Pharmaceuticals', 'Consumer Goods', 'Distribution'].map((area) => (
              <span 
                key={area}
                className="px-6 py-3 text-primary-dark font-medium rounded-2xl border border-accent/30 hover:border-accent/60 transition-all duration-300 hover:scale-105"
                style={{ background: 'var(--gradient-shine)' }}
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
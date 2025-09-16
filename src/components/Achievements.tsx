import { TrendingUp, Award, Target, Users, BarChart3, DollarSign, Briefcase, Building2 } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      icon: BarChart3,
      metric: '187%',
      title: 'BA Productivity Increase',
      description: 'Transformed business associate performance through strategic process optimization and targeted training programs.'
    },
    {
      icon: DollarSign,
      metric: '359%',
      title: 'SIM & Top-up Sales Growth',
      description: 'Achieved exceptional growth in telecom product sales through innovative merchandising and sales strategies.'
    },
    {
      icon: Target,
      metric: '100%',
      title: 'Visibility Achievement',
      description: 'Delivered complete market visibility through comprehensive brand presence and strategic positioning.'
    },
    {
      icon: Award,
      metric: '85%+',
      title: 'Target Achievement Rate',
      description: 'Consistently exceeded performance targets across multiple projects and client engagements.'
    },
    {
      icon: Users,
      metric: '500+',
      title: 'Professionals Trained',
      description: 'Successfully trained and developed field force teams across various industry verticals.'
    },
    {
      icon: Briefcase,
      metric: '50+',
      title: 'Projects Delivered',
      description: 'Completed diverse consulting projects spanning multiple industries and operational domains.'
    }
  ];

  return (
    <section id="achievements" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        {/* Small spacer for breathing room after previous section */}
        <div className="mb-8" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={achievement.title}
                className={`card-achievement group fade-in-delay-${Math.min(index % 3 + 1, 3)}`}
              >
                <div className="relative">
                  {/* Icon and Metric */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 border border-accent/30"
                      style={{ background: 'var(--gradient-shine)' }}
                    >
                      <Icon className="h-8 w-8 text-primary-dark" />
                    </div>
                    <div className="text-right">
                      <div
                        className="text-3xl font-bold group-hover:scale-105 transition-transform duration-300 bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent"
                      >
                        {achievement.metric}
                      </div>
                    </div>
                  </div>

                  {/* Title and Description */}
                  <h3 className="heading-card text-foreground group-hover:text-primary transition-colors">
                    {achievement.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {achievement.description}
                  </p>

                  {/* Decorative element */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl -rotate-6 group-hover:rotate-0 transition-transform duration-500"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 fade-in">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">10+</div>
            <div className="text-foreground/70">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">6</div>
            <div className="text-foreground/70">Industries Served</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">100+</div>
            <div className="text-foreground/70">Clients Served</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">95%</div>
            <div className="text-foreground/70">Client Satisfaction</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center fade-in">
          <div className="card-professional inline-block max-w-2xl">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Business?</h3>
            <p className="text-foreground/70 mb-6">
              Let's discuss how these proven strategies can be applied to accelerate your business growth
              and achieve exceptional results.
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-hero"
            >
              Start Your Transformation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;

import { Calendar, MapPin, Award, Briefcase } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Professional Bio */}
          <div className="fade-in-delay-1">
            <div className="card-professional">
              <h3 className="heading-card">Professional Journey</h3>
              <p className="text-foreground/80 mb-6 leading-relaxed">
                With over a decade of experience in business consulting, I specialize in sales acceleration, 
                merchandising operations, and strategic field force training. My expertise spans across 
                FMCG, Retail, Modern Trade, Telecom, Beverages, and Pharmaceutical industries.
              </p>
              
              <p className="text-foreground/80 mb-6 leading-relaxed">
                I have successfully led transformational initiatives that have resulted in significant 
                productivity improvements, sales growth, and operational efficiency gains. My approach 
                combines strategic thinking with hands-on execution to deliver measurable results.
              </p>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center text-sm text-foreground/70">
                  <Calendar className="h-4 w-4 mr-2 text-primary" />
                  <span>10+ Years Experience</span>
                </div>
                <div className="flex items-center text-sm text-foreground/70">
                  <MapPin className="h-4 w-4 mr-2 text-primary" />
                  <span>India & Global Markets</span>
                </div>
              </div>
            </div>
          </div>

          {/* Key Stats & Timeline */}
          <div className="space-y-6 fade-in-delay-2">
            <div className="card-achievement">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">Proven Track Record</h4>
                  <p className="text-foreground/70 mb-3">
                    Delivered exceptional results across multiple industries with consistent growth metrics.
                  </p>
                  <ul className="space-y-1 text-sm text-foreground/70">
                    <li>• 187% BA Productivity Improvement</li>
                    <li>• 359% SIM & Top-up Sales Growth</li>
                    <li>• 100% Visibility Achievement Rate</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="card-achievement">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Briefcase className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">Industry Expertise</h4>
                  <p className="text-foreground/70 mb-3">
                    Specialized knowledge across diverse business verticals and operational frameworks.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['FMCG', 'Retail', 'Modern Trade', 'Telecom', 'Beverages', 'Pharma'].map((industry) => (
                      <span 
                        key={industry}
                        className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                      >
                        {industry}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          <div className="card-professional fade-in-delay-1">
            <h3 className="heading-card text-primary">Vision</h3>
            <p className="text-foreground/80 leading-relaxed">
              To be the catalyst for organizational transformation, enabling businesses to achieve 
              sustainable growth through strategic innovation, operational excellence, and 
              performance-driven solutions.
            </p>
          </div>

          <div className="card-professional fade-in-delay-2">
            <h3 className="heading-card text-primary">Mission</h3>
            <p className="text-foreground/80 leading-relaxed">
              Empowering organizations with data-driven strategies, comprehensive training programs, 
              and proven methodologies that deliver measurable results and create lasting competitive advantages.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
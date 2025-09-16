import { motion } from 'framer-motion';
import { LinkedinIcon, Mail, Award } from 'lucide-react';

const Team = () => {
  const leadership = [
    {
      name: "Parag Param Anand Wasnik",
      role: "Director & Founder",
      education: "MBA + B.E. (Mechanical)",
      experience: "22+ years FMCG/Retail/Consumer Goods",
      image: "/assets/pw.jpeg", // Using the same image as placeholder
      specialties: ["Strategic Planning", "Market Expansion", "Operations Excellence", "Team Leadership"]
    },
    {
      name: "Sheetal Parag Wasnik",
      role: "Director",
      education: "Business Management",
      experience: "Operations & Strategic Planning",
      image: "/assets/sw.png", // Placeholder - replace with actual image
      specialties: ["Business Operations", "Client Relations", "Strategic Partnerships", "Quality Assurance"]
    }
  ];

  const teamStructure = [
    { role: "CTO", count: 1, description: "Technology leadership and platform development" },
    { role: "Manager", count: 1, description: "Project management and client coordination" },
    { role: "Accountant", count: 1, description: "Financial management and compliance" },
    { role: "Engineer", count: 1, description: "Technical implementation and support" },
    { role: "Workers", count: 24, description: "Operational support and execution" }
  ];

  return (
    <section id="team" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading-section text-primary">Our Team</h2>
          <p className="text-lead text-foreground/80 max-w-3xl mx-auto">
            Experienced leadership and dedicated professionals driving business excellence
          </p>
        </motion.div>

        {/* Leadership Team */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {leadership.map((leader, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="card-professional p-8 text-center group hover:scale-105 transition-all duration-300"
            >
              <div className="relative mb-6">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-32 h-32 rounded-full mx-auto object-cover shadow-lg"
                  onError={(e) => {
                    e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128' viewBox='0 0 128 128'%3E%3Crect width='128' height='128' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial, sans-serif' font-size='14' fill='%236b7280' text-anchor='middle' dy='0.3em'%3E" + leader.name.split(' ').map(n => n[0]).join('') + "%3C/text%3E%3C/svg%3E";
                  }}
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              <h3 className="heading-card text-primary mb-2">{leader.name}</h3>
              <div className="flex justify-center mb-4">
                <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
                  {leader.role}
                </span>
              </div>
              
              <div className="space-y-2 mb-6 text-sm text-foreground/70">
                <p><span className="font-semibold">Education:</span> {leader.education}</p>
                <p><span className="font-semibold">Experience:</span> {leader.experience}</p>
              </div>
              
              <div className="mb-6">
                <h4 className="font-semibold text-primary mb-3">Key Specialties:</h4>
                <div className="flex flex-wrap gap-2 justify-center">
                  {leader.specialties.map((specialty, idx) => (
                    <span key={idx} className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-center space-x-4">
                <button className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors">
                  <LinkedinIcon className="h-4 w-4 text-primary" />
                </button>
                <button className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors">
                  <Mail className="h-4 w-4 text-primary" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Team Structure */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="card-professional p-8"
        >
          <div className="flex items-center justify-center mb-8">
            <Award className="h-8 w-8 text-accent mr-3" />
            <h3 className="heading-card text-primary">Team Structure</h3>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6">
            {teamStructure.map((team, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-4 bg-muted/30 rounded-xl"
              >
                <div className="text-3xl font-bold text-accent mb-2">{team.count}</div>
                <div className="font-semibold text-primary mb-2">{team.role}</div>
                <div className="text-xs text-foreground/70 leading-relaxed">{team.description}</div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <div className="text-2xl font-bold text-primary mb-2">Total Team Size: 28 Members</div>
            <p className="text-foreground/70">Dedicated professionals committed to client success</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
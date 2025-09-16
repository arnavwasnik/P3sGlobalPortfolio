import { motion } from 'framer-motion';

const CompetitiveAnalysis = () => {
  const competitorData = [
    { name: 'P3S Global', quality: 95, globalReach: 90, size: 100 },
    { name: 'Competitor A', quality: 70, globalReach: 60, size: 80 },
    { name: 'Competitor B', quality: 60, globalReach: 80, size: 70 },
    { name: 'Competitor C', quality: 80, globalReach: 50, size: 60 },
    { name: 'Competitor D', quality: 50, globalReach: 70, size: 50 }
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-card p-3 rounded-lg shadow-lg border">
          <p className="font-semibold text-primary">{data.name}</p>
          <p className="text-sm">Quality & Affordability: {data.quality}%</p>
          <p className="text-sm">Global Reach: {data.globalReach}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <section id="competitive-analysis" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading-section text-primary">Competitive Analysis</h2>
          <p className="text-lead text-foreground/80 max-w-3xl mx-auto">
            Our position in the market: High quality & affordability with exceptional global reach
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="card-professional p-8"
        >
          <h3 className="heading-card text-primary text-center mb-8">Market Positioning</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
            {competitorData.map((company, index) => (
              <div key={index} className="text-center p-4 bg-muted/30 rounded-xl">
                <div className="text-lg font-bold text-primary mb-2">{company.name}</div>
                <div className="space-y-1 text-sm">
                  <div>Quality: {company.quality}%</div>
                  <div>Global Reach: {company.globalReach}%</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4 bg-accent/10 rounded-xl">
              <div className="text-2xl font-bold text-accent mb-2">95%</div>
              <div className="text-sm text-foreground/70">Quality & Affordability</div>
            </div>
            <div className="p-4 bg-primary/10 rounded-xl">
              <div className="text-2xl font-bold text-primary mb-2">90%</div>
              <div className="text-sm text-foreground/70">Global Reach</div>
            </div>
            <div className="p-4 bg-muted rounded-xl">
              <div className="text-2xl font-bold text-primary mb-2">#1</div>
              <div className="text-sm text-foreground/70">Market Position</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CompetitiveAnalysis;
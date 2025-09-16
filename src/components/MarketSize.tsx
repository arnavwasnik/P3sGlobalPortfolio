import { motion } from 'framer-motion';


const MarketSize = () => {
  const marketData = [
    { name: 'TAM', value: 430, color: '#0A3D62' },
    { name: 'SAM', value: 7.8, color: '#C9A227' },
    { name: 'SOM', value: 0.078, color: '#F5F6FA' }
  ];

  const companyStats = [
    { category: 'Manufacturing Companies', count: '680k+', description: 'Total in India' },
    { category: 'Manufacturers', count: '20k+', description: 'Target segment' },
    { category: 'Wholesalers/Retailers', count: '10k+', description: 'Distribution partners' },
    { category: 'SMEs', count: '3k', description: 'Small & medium enterprises' }
  ];

  const geographicData = [
    { region: 'India', percentage: 60 },
    { region: 'SE Asia', percentage: 25 },
    { region: 'Middle East', percentage: 15 }
  ];

  return (
    <section id="market-size" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading-section text-primary">Target Market & Market Size</h2>
          <p className="text-lead text-foreground/80 max-w-3xl mx-auto">
            Comprehensive market analysis and target segmentation for strategic positioning
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* Market Size Chart */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="card-professional p-8"
          >
            <h3 className="heading-card text-primary mb-6 text-center">Market Size (USD Billion)</h3>
            <div className="space-y-4">
              {marketData.map((market, index) => (
                <div key={index} className="flex justify-between items-center p-4 bg-muted/30 rounded-xl">
                  <span className="font-semibold text-primary">{market.name}</span>
                  <span className="text-2xl font-bold text-accent">${market.value}B</span>
                </div>
              ))}
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-foreground/70">
                Projected Market Share: <span className="font-semibold text-accent">1% of SAM in 5 years</span>
              </p>
            </div>
          </motion.div>

          {/* Company Statistics */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="heading-card text-primary text-center mb-8">Target Companies</h3>
            {companyStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-professional p-6"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-primary">{stat.category}</span>
                  <span className="text-2xl font-bold text-accent">{stat.count}</span>
                </div>
                <p className="text-foreground/70 text-sm">{stat.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Geographic Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="card-professional p-8"
        >
          <h3 className="heading-card text-primary text-center mb-8">Geographic Focus</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {geographicData.map((region, index) => (
              <div key={index} className="text-center">
                <h4 className="font-semibold text-primary mb-4">{region.region}</h4>
                <div className="mb-2">
                  <div className="w-full bg-muted rounded-full h-3">
                    <div className="bg-primary h-3 rounded-full transition-all duration-300" style={{width: `${region.percentage}%`}}></div>
                  </div>
                </div>
                <span className="text-lg font-bold text-accent">{region.percentage}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MarketSize;
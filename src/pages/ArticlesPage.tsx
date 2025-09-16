import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, BookOpen, TrendingUp, Users, Target } from 'lucide-react';

const ArticlesPage = () => {
  const articles = [
    {
      id: 1,
      title: "Digital Transformation in Indian Manufacturing: A Strategic Roadmap",
      description: "Exploring how Indian manufacturers can leverage digital technologies to enhance productivity and competitiveness in global markets.",
      category: "Digital Strategy",
      readTime: "8 min read",
      publishDate: "March 15, 2024",
      icon: TrendingUp,
      tags: ["Manufacturing", "Digital", "Strategy"]
    },
    {
      id: 2,
      title: "Building Effective Distribution Networks in Emerging Markets",
      description: "A comprehensive guide to designing and optimizing distribution channels for maximum reach and efficiency in developing economies.",
      category: "Distribution",
      readTime: "12 min read",
      publishDate: "February 28, 2024",
      icon: Target,
      tags: ["Distribution", "Emerging Markets", "RTM"]
    },
    {
      id: 3,
      title: "The Future of Field Force Training: Technology-Enabled Learning",
      description: "How modern training methodologies and digital platforms are revolutionizing sales force development and performance.",
      category: "Training & Development",
      readTime: "10 min read",
      publishDate: "February 10, 2024",
      icon: Users,
      tags: ["Training", "Sales Force", "Technology"]
    },
    {
      id: 4,
      title: "Market Entry Strategies for Indian Brands Going Global",
      description: "Essential frameworks and considerations for Indian companies planning international expansion in competitive markets.",
      category: "International Business",
      readTime: "15 min read",
      publishDate: "January 22, 2024",
      icon: BookOpen,
      tags: ["Global Expansion", "Strategy", "Market Entry"]
    },
    {
      id: 5,
      title: "Optimizing FMCG Supply Chains Through Data Analytics",
      description: "Leveraging advanced analytics to enhance supply chain visibility, reduce costs, and improve customer satisfaction.",
      category: "Supply Chain",
      readTime: "9 min read",
      publishDate: "January 8, 2024",
      icon: TrendingUp,
      tags: ["FMCG", "Analytics", "Supply Chain"]
    },
    {
      id: 6,
      title: "Consumer Behavior Trends in Post-Pandemic Retail",
      description: "Understanding shifting consumer preferences and adapting retail strategies for the new normal in Indian markets.",
      category: "Consumer Insights",
      readTime: "11 min read",
      publishDate: "December 18, 2023",
      icon: Users,
      tags: ["Consumer Behavior", "Retail", "Trends"]
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Header Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="section-padding bg-gradient-to-br from-primary/5 to-accent/10"
      >
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="heading-hero text-primary mb-6"
          >
            Articles & Insights
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lead text-foreground/80 max-w-3xl mx-auto"
          >
            Expert perspectives on business strategy, market trends, and operational excellence 
            from years of consulting experience across diverse industries.
          </motion.p>
        </div>
      </motion.section>

      {/* Articles Grid */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {articles.map((article, index) => {
              const Icon = article.icon;
              return (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="card-professional group cursor-pointer"
                >
                  {/* Article Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-300">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-accent bg-gradient-to-r from-accent/10 to-accent/20 px-3 py-1 rounded-full">
                        {article.category}
                      </span>
                    </div>
                  </div>

                  {/* Article Content */}
                  <h3 className="heading-card text-primary mb-3 group-hover:text-primary/80 transition-colors">
                    {article.title}
                  </h3>
                  
                  <p className="text-foreground/70 mb-6 leading-relaxed">
                    {article.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gradient-to-r from-primary/5 to-accent/10 text-primary text-xs font-medium rounded-full border border-primary/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Article Meta */}
                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <div className="flex items-center space-x-4 text-sm text-foreground/60">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{article.publishDate}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                    
                    <motion.button
                      whileHover={{ x: 5 }}
                      className="flex items-center space-x-2 text-primary font-medium text-sm hover:text-primary/80 transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-4 w-4" />
                    </motion.button>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Call to Action */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="text-center mt-16"
          >
            <div className="card-professional max-w-2xl mx-auto">
              <h3 className="heading-card text-primary mb-4">Want to Stay Updated?</h3>
              <p className="text-foreground/70 mb-6">
                Subscribe to receive the latest insights on business strategy, market trends, 
                and operational excellence directly in your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-hero whitespace-nowrap"
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ArticlesPage;
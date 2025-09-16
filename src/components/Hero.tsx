import { ArrowRight, Award, TrendingUp, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Hero = () => {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    { src: '/assets/hero.jpeg', alt: 'Parag Wasnik - Business Consultant' },
    { src: '/assets/hero2.jpg', alt: 'Business Strategy Session' },
    { src: '/assets/hero3.jpg', alt: 'Global Market Analysis' },
    { src: '/assets/hero4.jpg', alt: 'Professional Consulting' }
  ];

  // 🔑 Auto-play: advance every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const goToContact = () => navigate('/contact');
  const goToServices = () => navigate('/services');

  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10 flex items-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen py-16 lg:py-20">
          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 lg:order-1"
          >
            <motion.div
              className="relative group"
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto rounded-3xl overflow-hidden shadow-hero">
                {heroImages.map((image, index) => (
                  <motion.img
                    key={index}
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-96 object-cover"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: index === currentImageIndex ? 1 : 0 }}
                    transition={{ duration: 0.8 }}
                    style={{
                      position: index === 0 ? 'relative' : 'absolute',
                      top: 0,
                      left: 0
                    }}
                    onError={(e) => {
                      e.currentTarget.src =
                        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial, sans-serif' font-size='18' fill='%236b7280' text-anchor='middle' dy='0.3em'%3EParag Wasnik%3C/text%3E%3C/svg%3E";
                    }}
                  />
                ))}

                {/* Image Indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                  {heroImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        index === currentImageIndex
                          ? 'bg-white scale-125 shadow-lg'
                          : 'bg-white/50 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="order-1 lg:order-2 text-center lg:text-left"
          >
            <motion.h1
              className="heading-hero text-primary mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Parag Wasnik
              <span className="block text-accent">Business Consultant</span>
            </motion.h1>

            <motion.p
              className="text-lead text-foreground/80 mb-8 max-w-2xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              Empowering Indian Brands to Go Global
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.6 }}
            >
              <motion.button
                onClick={goToServices}
                className="px-6 py-3 rounded-lg font-semibold text-white shadow-lg transition-transform duration-300"
                style={{ backgroundColor: '#D3AF37' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Services
                <ArrowRight className="ml-2 h-5 w-5 inline-block" />
              </motion.button>

              <motion.button
                onClick={goToContact}
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch
              </motion.button>
            </motion.div>

            {/* Key Stats */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.8 }}
            >
              {[
                { icon: TrendingUp, value: '187%', label: 'BA Productivity' },
                { icon: Award, value: '359%', label: 'Sales Growth' },
                { icon: Users, value: '100%', label: 'Visibility' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="card-professional text-center p-3 sm:p-4 group hover:bg-gradient-to-br hover:from-primary/5 hover:to-accent/5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6 + index * 0.2, duration: 0.6 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                >
                  <motion.div
                    className="flex items-center justify-center mb-2"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <stat.icon className="h-6 w-6 text-accent" />
                  </motion.div>
                  <motion.div
                    className="text-xl font-bold text-primary mb-1"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.8 + index * 0.2, type: 'spring', stiffness: 500 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-sm text-foreground/70">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary/60 rounded-full animate-bounce mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

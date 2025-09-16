import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  // Images no longer need title/alt for display
  const galleryImages = [
    { src: '/assets/gallery1.jpeg' },
    { src: '/assets/gallery2.jpg' },
    { src: '/assets/gallery3.jpg' },
    { src: '/assets/gallery4.png' },
    { src: '/assets/gallery5.jpg' },
    { src: '/assets/gallery6.jpeg' }
  ];

  // Google Drive videos
  const videos = [
    {
      id: '1k5JybDEPtooKema1GBi6cXcfRlXNV6YA',
      title: 'International Market',
      src: 'https://drive.google.com/file/d/1k5JybDEPtooKema1GBi6cXcfRlXNV6YA/preview'
    },
    {
      id: '1jyl7krB92Srw8InIQ4kwWNevVca8MTES',
      title: 'Introduction',
      src: 'https://drive.google.com/file/d/1jyl7krB92Srw8InIQ4kwWNevVca8MTES/preview'
    },
    {
      id: '1k5Rsn_dSTvAykxpsBFzxXMELHLpa4OCu',
      title: 'People Management',
      src: 'https://drive.google.com/file/d/1k5Rsn_dSTvAykxpsBFzxXMELHLpa4OCu/preview'
    },
    {
      id: '1k2w-WDnCpnfc4fcWE5lR3JUlLhxHU_2O',
      title: 'Purpose',
      src: 'https://drive.google.com/file/d/1k2w-WDnCpnfc4fcWE5lR3JUlLhxHU_2O/preview'
    }
  ];

  const nextVideo = () =>
    setCurrentVideoIndex((prev) => (prev + 1) % videos.length);

  const prevVideo = () =>
    setCurrentVideoIndex((prev) => (prev - 1 + videos.length) % videos.length);

  const openLightbox = (index: number) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    if (direction === 'prev') {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    } else {
      setSelectedImage(selectedImage === galleryImages.length - 1 ? 0 : selectedImage + 1);
    }
  };

  return (
    <section id="gallery" className="section-padding">
      <div className="max-w-7xl mx-auto">

        {/* Featured Video Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-center mb-8 text-primary">Professional Insights</h3>
          <div className="relative max-w-4xl mx-auto">
            <div className="card-professional p-8" style={{ background: 'var(--gradient-shine)' }}>
              <div className="relative aspect-video rounded-xl overflow-hidden group">
                <iframe
                  src={videos[currentVideoIndex].src}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="w-full h-full rounded-xl"
                  title={videos[currentVideoIndex].title}
                />
              </div>
              <div className="flex items-center justify-between mt-6">
                <button
                  onClick={prevVideo}
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105 border border-accent/30"
                  style={{ background: 'var(--gradient-shine)' }}
                >
                  <ChevronLeft className="w-6 h-6 text-primary-dark" />
                </button>
                <div className="text-center">
                  <h4 className="font-semibold text-lg text-primary">{videos[currentVideoIndex].title}</h4>
                  <p className="text-sm text-foreground/70 mt-1">
                    {currentVideoIndex + 1} of {videos.length}
                  </p>
                </div>
                <button
                  onClick={nextVideo}
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105 border border-accent/30"
                  style={{ background: 'var(--gradient-shine)' }}
                >
                  <ChevronRight className="w-6 h-6 text-primary-dark" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Photo Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-center mb-8 text-primary">Photo Gallery</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="card-professional cursor-pointer group overflow-hidden"
                onClick={() => openLightbox(index)}
              >
                <div className="relative aspect-video overflow-hidden rounded-xl">
                  <img
                    src={image.src}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Lightbox Modal */}
        {selectedImage !== null && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
              <button
                onClick={() => navigateImage('prev')}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={() => navigateImage('next')}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              <img
                src={galleryImages[selectedImage].src}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;

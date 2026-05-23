import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaArrowLeft, FaArrowRight, FaTimes } from 'react-icons/fa';

const Gallery = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const galleryImages = [
    {
      url: "https://i.postimg.cc/QNcwCK98/Screenshot-2025-04-28-152944.png",
      alt: "Professional curly fade haircut - side view"
    },
    {
      url: "https://i.postimg.cc/CL1GtWV3/Screenshot-2025-04-28-153049.png",
      alt: "Professional curly fade haircut - back view"
    },
    {
      url: "https://i.postimg.cc/Y9nK14Nh/image.png",
      alt: "Modern men's haircut - side profile"
    },
    {
      url: "https://i.postimg.cc/sgrjfhTr/image.png",
      alt: "Textured men's haircut - profile view"
    },
    {
      url: "https://i.postimg.cc/433Tnbtr/image.png",
      alt: "Contemporary fade haircut - side view"
    },
    {
      url: "https://i.postimg.cc/ZK3hLw56/image.png",
      alt: "Classic men's taper haircut - side view"
    }
  ];

  const openLightbox = (index) => {
    setCurrentImage(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImage((currentImage + 1) % galleryImages.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImage((currentImage - 1 + galleryImages.length) % galleryImages.length);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="gallery" className="section bg-primary-dark">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
          ref={ref}
        >
          <h2 className="section-title">Our Gallery</h2>
          <p className="section-subtitle">
            Take a look at some of our finest work and the experience we provide at Lakeside Barber & Co.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="overflow-hidden rounded-lg shadow-md cursor-pointer group relative aspect-square"
              onClick={() => openLightbox(index)}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                  <span className="text-lg font-medium">View Larger</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 text-white text-3xl hover:text-accent-gold transition-colors duration-300 z-10"
            onClick={closeLightbox}
          >
            <FaTimes />
          </button>
          
          <button
            className="absolute left-4 md:left-10 text-white text-3xl hover:text-accent-gold transition-colors duration-300 z-10"
            onClick={prevImage}
          >
            <FaArrowLeft />
          </button>
          
          <div className="relative max-w-4xl max-h-[80vh] w-full h-full flex items-center justify-center p-4">
            <img
              src={galleryImages[currentImage].url}
              alt={galleryImages[currentImage].alt}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          
          <button
            className="absolute right-4 md:right-10 text-white text-3xl hover:text-accent-gold transition-colors duration-300 z-10"
            onClick={nextImage}
          >
            <FaArrowRight />
          </button>
        </motion.div>
      )}
    </section>
  );
};

export default Gallery;
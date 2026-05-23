import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaPhone, FaCalendarAlt } from 'react-icons/fa';

const Hero = () => {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center bg-primary-dark text-white"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(https://i.postimg.cc/sgNqdSx3/Screenshot-2025-05-27-174708.png)`
        }}
      ></div>
      <div className="absolute inset-0 bg-black bg-opacity-10 hero-pattern"></div>
      
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-shadow"
          >
            Lakeside Barber & Co.
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 max-w-md"
          >
            <Link
              to="booking"
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              className="btn btn-primary flex items-center justify-center gap-2"
            >
              <FaCalendarAlt /> Book Appointment
            </Link>
            
            <a
              href="tel:+18175047210"
              className="btn btn-outline flex items-center justify-center gap-2"
            >
              <FaPhone /> (817) 504-7210
            </a>
          </motion.div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-10 left-0 right-0 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.6, 
            delay: 1.2,
            repeat: Infinity,
            repeatType: "reverse",
            repeatDelay: 0.5
          }}
        >
          <Link
            to="services"
            spy={true}
            smooth={true}
            offset={-70}
            duration={500}
            className="text-white flex flex-col items-center cursor-pointer"
          >
            <span className="text-sm mb-2">Discover Our Services</span>
            <span className="block w-6 h-6 border-b-2 border-r-2 border-white transform rotate-45"></span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
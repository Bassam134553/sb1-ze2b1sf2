import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCut, FaExternalLinkAlt } from 'react-icons/fa';

const Booking = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section id="booking" className="section bg-accent-red text-white relative">
      <div className="absolute inset-0 hero-pattern opacity-10"></div>
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
          ref={ref}
        >
          <h2 className="section-title">Book Your Appointment</h2>
          <p className="section-subtitle text-gray-200">
            Schedule your next haircut or grooming service online with our easy booking system.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-lg">
              <div className="flex items-start space-x-4">
                <FaCut className="text-2xl text-accent-gold flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-2 font-heading">Appointment Tips</h3>
                  <ul className="space-y-2">
                    <li>Book at least 24 hours in advance for guaranteed slots</li>
                    <li>Arrive 5-10 minutes before your appointment</li>
                    <li>Let us know if you need to cancel or reschedule</li>
                    <li>Bring reference photos if you have a specific style in mind</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-lg shadow-xl overflow-hidden"
          >
            <div className="p-6 bg-primary-dark text-white">
              <h3 className="text-2xl font-bold font-heading">Online Booking</h3>
              <p className="mt-2">
                Schedule your appointment using our online booking system powered by Square.
              </p>
            </div>
            <div className="p-6 text-primary-dark">
              <p className="mb-4">
                Click the button below to access our booking portal where you can:
              </p>
              <ul className="mb-6 space-y-2">
                <li className="flex items-start space-x-2">
                  <span className="text-accent-red">•</span>
                  <span>Choose your preferred service</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-accent-red">•</span>
                  <span>Select your barber</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-accent-red">•</span>
                  <span>Pick a convenient date and time</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-accent-red">•</span>
                  <span>Receive confirmation instantly</span>
                </li>
              </ul>
              <a
                href="https://lakeside-barber-co.square.site/?fbclid=PAZXh0bgNhZW0CMTEAAadqhufP2C8DS0SwVxEbAgCZR4VEvixD-4RJyAyM0-5qXrOBU1xWVwBscuiXAg_aem_5Xke3V3Tx-QAUDV8KklyCw"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn bg-accent-red hover:bg-red-800 text-white flex items-center justify-center gap-2"
              >
                <FaExternalLinkAlt /> Book Now with Square
              </a>
              <p className="mt-4 text-sm text-gray-600 text-center">
                Or call us at{" "}
                <a href="tel:+18175047210" className="text-accent-red font-medium">
                  (817) 504-7210
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
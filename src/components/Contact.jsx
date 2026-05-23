import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaMapMarkerAlt, FaPhone, FaClock } from 'react-icons/fa';

const Contact = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section id="contact" className="section bg-gray-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
          ref={ref}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-center text-black">Contact Us</h2>
          <p className="text-lg md:text-xl text-center max-w-3xl mx-auto mb-16 text-gray-600">
            Have questions or need more information? Reach out to us using any of the methods below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8 bg-white p-8 rounded-lg shadow-lg"
          >
            <div className="flex items-start">
              <div className="w-10 h-10 flex items-center justify-center">
                <FaMapMarkerAlt className="text-2xl text-accent-red" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2 font-heading">Our Location</h3>
                <p className="text-gray-600">
                  (We are located in the IMAGE STUDIOS Solon Suites)<br />
                  3540 Grapevine Mills Blvd #500, Suite 120<br />
                  Grapevine, Texas 76051
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-10 h-10 flex items-center justify-center">
                <FaPhone className="text-2xl text-accent-red" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2 font-heading">Phone</h3>
                <p className="text-gray-600">
                  <a href="tel:+18175047210" className="hover:text-accent-red transition-colors duration-300">
                    +1 (817) 504-7210
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-10 h-10 flex items-center justify-center">
                <FaClock className="text-2xl text-accent-red" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2 font-heading">Business Hours</h3>
                <ul className="text-gray-600 space-y-1">
                  <li className="flex justify-between">
                    <span>Monday</span>
                    <span>10:00 AM - 7:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Tuesday</span>
                    <span>10:00 AM - 7:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Wednesday</span>
                    <span>10:00 AM - 7:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Thursday</span>
                    <span>10:00 AM - 7:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Friday</span>
                    <span>10:00 AM - 7:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Saturday</span>
                    <span>9:00 AM - 5:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="h-full min-h-[400px] rounded-lg overflow-hidden shadow-xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3350.2980339238544!2d-97.04463968480453!3d32.88910488093723!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864c2b77978dbc1d%3A0xb19945be7782fe0!2s3540%20Grapevine%20Mills%20Blvd%2C%20Grapevine%2C%20TX%2076051!5e0!3m2!1sen!2sus!4v1654456787654!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lakeside Barber & Co. Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
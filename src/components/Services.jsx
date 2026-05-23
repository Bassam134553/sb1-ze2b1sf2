import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCut, FaChild, FaHotjar, FaClock, FaTimes } from 'react-icons/fa';

const Services = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [showAllServices, setShowAllServices] = useState(false);

  const mainServices = [
    {
      id: 1,
      name: "Haircuts",
      description: "Professional haircut styled and groomed to perfection.",
      price: "$45",
      duration: "30 mins",
      icon: <FaCut className="text-3xl text-accent-gold" />,
      bookingLink: "https://lakeside-barber-co.square.site/?fbclid=PAZXh0bgNhZW0CMTEAAadqhufP2C8DS0SwVxEbAgCZR4VEvixD-4RJyAyM0-5qXrOBU1xWVwBscuiXAg_aem_5Xke3V3Tx-QAUDV8KklyCw"
    },
    {
      id: 2,
      name: "Head Shave",
      description: "Complete head shave with precision and care.",
      price: "$50",
      duration: "30 mins",
      icon: <FaChild className="text-3xl text-accent-gold" />,
      bookingLink: "https://lakeside-barber-co.square.site/?fbclid=PAZXh0bgNhZW0CMTEAAadqhufP2C8DS0SwVxEbAgCZR4VEvixD-4RJyAyM0-5qXrOBU1xWVwBscuiXAg_aem_5Xke3V3Tx-QAUDV8KklyCw"
    },
    {
      id: 3,
      name: "Haircut & Straight Razor Shave",
      description: "Complete haircut with traditional straight razor shave and hot towel.",
      price: "$90",
      duration: "50 mins",
      icon: <FaHotjar className="text-3xl text-accent-gold" />,
      bookingLink: "https://lakeside-barber-co.square.site/?fbclid=PAZXh0bgNhZW0CMTEAAadqhufP2C8DS0SwVxEbAgCZR4VEvixD-4RJyAyM0-5qXrOBU1xWVwBscuiXAg_aem_5Xke3V3Tx-QAUDV8KklyCw"
    }
  ];

  const allServices = [
    { name: "Haircuts", duration: "30 mins", price: "$45.00" },
    { name: "Head Shave", duration: "30 mins", price: "$50.00" },
    { name: "Head Shave & Beard Trim", duration: "40 mins", price: "$75.00" },
    { name: "Head Shave & Deluxe Beard Trim", duration: "50 mins", price: "$80.00" },
    { name: "Head Shave & Straight Razor Shave", duration: "1 hr 5 mins", price: "$100.00" },
    { name: "Kids Cut / 12 Under", duration: "30 mins", price: "$20.00" },
    { name: "Kids Cuts / 13-18", duration: "30 mins", price: "$30.00" },
    { name: "Long Hair Cuts for Men", duration: "45 mins", price: "$50.00" },
    { name: "Long Haircuts for Kids 13-18", duration: "35 mins", price: "$35.00" },
    { name: "Neck Trim & Edge Up", duration: "15 mins", price: "$15.00" },
    { name: "Shampoo", duration: "15 mins", price: "$15.00" },
    { name: "Straight Razor Shaves", duration: "45 mins", price: "$55.00" },
    { name: "Beard Trim Services", duration: "15 mins", price: "$30.00" },
    { name: "Deluxe Beard Trim", duration: "30 mins", price: "$35.00" },
    { name: "Ears & Nose Waxing", duration: "15 mins", price: "$15.00" },
    { name: "Haircut & Beard Trim", duration: "45 mins", price: "$60.00" },
    { name: "Haircut & Deluxe Beard Trim", duration: "1 hr", price: "$70.00" },
    { name: "Haircut & Ear / Nose Wax", duration: "45 mins", price: "$55.00" },
    { name: "Haircut & Shampoo", duration: "45 mins", price: "$50.00" },
    { name: "Haircut & Straight Razor Shave", duration: "50 mins", price: "$90.00" },
    { name: "Haircut with Beard Trim & Shampoo", duration: "1 hr", price: "$80.00" },
    { name: "Haircut with Deluxe Beard Trim & Shampoo", duration: "1 hr 5 mins", price: "$85.00" },
    { name: "Haircut with Ear/Nose Wax & Shampoo", duration: "50 mins", price: "$75.00" },
    { name: "Haircut with Straight Razor Shave & Shampoo", duration: "1 hr 5 mins", price: "$110.00" }
  ];

  const openModal = () => {
    setShowAllServices(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowAllServices(false);
    document.body.style.overflow = 'auto';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="services" className="section bg-gray-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
          ref={ref}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-center text-black">Our Premium Services</h2>
          <p className="text-lg md:text-xl text-center max-w-3xl mx-auto mb-16 text-gray-600">
            We offer a comprehensive range of professional barbering services tailored to meet your individual style and needs.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {mainServices.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border-t-4 border-accent-red flex flex-col"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-2 font-heading text-black">{service.name}</h3>
              <p className="text-black mb-4 flex-grow">{service.description}</p>
              <div className="flex justify-between items-center mb-4">
                <div className="text-xl font-bold text-black">{service.price}</div>
                <div className="flex items-center text-black">
                  <FaClock className="mr-2" />
                  {service.duration}
                </div>
              </div>
              <a
                href={service.bookingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn bg-accent-red hover:bg-red-800 text-white flex items-center justify-center gap-2 mt-auto"
              >
                Book Now
              </a>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 mb-6">
            *All services include complimentary refreshments and styling advice.
          </p>
          <button 
            onClick={openModal}
            className="btn btn-primary"
          >
            View All Services
          </button>
        </motion.div>
      </div>

      {/* Services Modal */}
      <AnimatePresence>
        {showAllServices && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black bg-opacity-75 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-black font-heading">All Services & Pricing</h2>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  <FaTimes />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {allServices.map((service, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 p-4 rounded-lg border border-gray-200"
                    >
                      <h3 className="font-bold text-black mb-2">{service.name}</h3>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center text-gray-600">
                          <FaClock className="mr-2 text-sm" />
                          <span className="text-sm">{service.duration}</span>
                        </div>
                        <div className="text-lg font-bold text-accent-red">{service.price}</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 text-center">
                  <p className="text-gray-600 mb-4">
                    Ready to book your appointment?
                  </p>
                  <a
                    href="https://lakeside-barber-co.square.site/?fbclid=PAZXh0bgNhZW0CMTEAAadqhufP2C8DS0SwVxEbAgCZR4VEvixD-4RJyAyM0-5qXrOBU1xWVwBscuiXAg_aem_5Xke3V3Tx-QAUDV8KklyCw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn bg-accent-red hover:bg-red-800 text-white"
                  >
                    Book Online Now
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Services;
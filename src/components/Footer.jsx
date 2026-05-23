import React from 'react';
import { Link } from 'react-scroll';
import { FaFacebookF, FaInstagram, FaTwitter, FaYelp, FaPhone, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-white">
      <div className="container">
        <div className="pt-16 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* About */}
            <div>
              <h3 className="text-xl font-bold mb-4 font-heading">Lakeside Barber & Co.</h3>
              <p className="text-gray-400 mb-4">
                Premium barbering services for the modern gentleman. Experience the perfect blend of traditional craftsmanship and contemporary style.
              </p>
              <div className="flex space-x-4">
                <a 
                  href="https://www.instagram.com/lakesidebarberco/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-accent-red transition-colors duration-300"
                >
                  <FaInstagram />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-4 font-heading">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="services"
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                    className="text-gray-400 hover:text-accent-gold transition-colors duration-300 cursor-pointer"
                  >
                    Our Services
                  </Link>
                </li>
                <li>
                  <Link
                    to="gallery"
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                    className="text-gray-400 hover:text-accent-gold transition-colors duration-300 cursor-pointer"
                  >
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link
                    to="booking"
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                    className="text-gray-400 hover:text-accent-gold transition-colors duration-300 cursor-pointer"
                  >
                    Book Appointment
                  </Link>
                </li>
                <li>
                  <Link
                    to="contact"
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                    className="text-gray-400 hover:text-accent-gold transition-colors duration-300 cursor-pointer"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-bold mb-4 font-heading">Contact Info</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <FaMapMarkerAlt className="text-accent-gold mt-1 flex-shrink-0" />
                  <span className="text-gray-400">
                    3540 Grapevine Mills Blvd #500, Suite 120<br />
                    Grapevine, Texas 76051
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <FaPhone className="text-accent-gold flex-shrink-0" />
                  <a 
                    href="tel:+18175047210" 
                    className="text-gray-400 hover:text-accent-gold transition-colors duration-300"
                  >
                    +1 (817) 504-7210
                  </a>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div>
              <h3 className="text-xl font-bold mb-4 font-heading">Business Hours</h3>
              <ul className="space-y-2">
                <li className="flex items-center space-x-3">
                  <FaClock className="text-accent-gold flex-shrink-0" />
                  <span className="text-gray-400">Monday: 10AM - 7PM</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="invisible">
                    <FaClock className="flex-shrink-0" />
                  </div>
                  <span className="text-gray-400">Tuesday: 10AM - 7PM</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="invisible">
                    <FaClock className="flex-shrink-0" />
                  </div>
                  <span className="text-gray-400">Wednesday: 10AM - 7PM</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="invisible">
                    <FaClock className="flex-shrink-0" />
                  </div>
                  <span className="text-gray-400">Thursday: 10AM - 7PM</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="invisible">
                    <FaClock className="flex-shrink-0" />
                  </div>
                  <span className="text-gray-400">Friday: 10AM - 7PM</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="invisible">
                    <FaClock className="flex-shrink-0" />
                  </div>
                  <span className="text-gray-400">Saturday: 9AM - 5PM</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="invisible">
                    <FaClock className="flex-shrink-0" />
                  </div>
                  <span className="text-gray-400">Sunday: Closed</span>
                </li>
              </ul>
              <div className="mt-4">
                <a
                  href="https://lakeside-barber-co.square.site/?fbclid=PAZXh0bgNhZW0CMTEAAadqhufP2C8DS0SwVxEbAgCZR4VEvixD-4RJyAyM0-5qXrOBU1xWVwBscuiXAg_aem_5Xke3V3Tx-QAUDV8KklyCw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-accent-red hover:bg-red-800 text-white px-4 py-2 rounded transition-colors duration-300"
                >
                  Book Online
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="py-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-500 text-sm mb-4 md:mb-0">
              &copy; {currentYear} Lakeside Barber & Co. All rights reserved.
            </div>
            <div className="text-gray-500 text-sm">
              Created by <a 
                href="https://bbautomations.org" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-400 transition-colors duration-300"
              >
                Bassam at BBautomations
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
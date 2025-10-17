'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { FaBars, FaTimes, FaRecycle, FaUsers, FaHandshake, FaLeaf, FaLightbulb, FaFacebook, FaInstagram, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function AboutPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen" style={{backgroundColor: '#f5f5dc'}}>
      {/* NAVBAR - Same as main page */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-6xl px-4">
        <div className="bg-white backdrop-blur-md rounded-full shadow-xl px-16 py-5">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="text-2xl font-bold whitespace-nowrap" style={{color: '#df7a5e', fontFamily: 'BM Hana, sans-serif'}}>
              RefurnMo
            </Link>
            
            {/* Desktop Navigation with underline animation */}
            <div className="hidden md:flex items-center gap-16">
              <Link href="/" className="nav-link relative text-gray-700 font-bold py-2 transition-colors duration-300 hover:text-[#df7a5e] group">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#df7a5e] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link href="/about" className="nav-link relative text-[#df7a5e] font-bold py-2 transition-colors duration-300 group">
                About
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#df7a5e]"></span>
              </Link>
              <Link href="/team" className="nav-link relative text-gray-700 font-bold py-2 transition-colors duration-300 hover:text-[#df7a5e] group">
                Team
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#df7a5e] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </div>
            
            {/* Mobile hamburger button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-[#df7a5e] focus:outline-none focus:text-[#df7a5e] transition-colors duration-300"
              >
                {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mt-2 bg-white/95 backdrop-blur-md rounded-3xl shadow-xl overflow-hidden"
          >
            <div className="px-6 py-4 space-y-2 text-center">
              <Link
                href="/"
                className="block px-4 py-3 text-gray-700 hover:text-[#df7a5e] hover:bg-gray-50 rounded-2xl font-bold transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className="block px-4 py-3 text-[#df7a5e] bg-gray-50 rounded-2xl font-bold transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/team"
                className="block px-4 py-3 text-gray-700 hover:text-[#df7a5e] hover:bg-gray-50 rounded-2xl font-bold transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Team
              </Link>
            </div>
          </motion.div>
        )}
      </nav>

      {/* HERO SECTION - Like Reference Image 2 */}
      <motion.section 
        className="min-h-screen"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        {/* Top Half - White Background */}
        <div className="bg-white pt-32 md:pt-40 pb-10 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div className="text-center mb-8 md:mb-12" variants={fadeInUp}>
              <p className="text-xs md:text-sm uppercase tracking-wider mb-3 md:mb-4" style={{color: '#df7a5e', fontWeight: 600, fontFamily: 'Segoe UI, sans-serif'}}>
                ABOUT US
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 md:mb-6 px-2" style={{color: '#df7a5e', fontFamily: 'Segoe UI, sans-serif'}}>
                Giving Furniture a<br />Second Life Starting 2025
              </h1>
              <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                RefurnMo is a social impact platform on a mission to inspire and empower everyone to give pre-loved furniture a second chance.
              </p>
            </motion.div>

            {/* Image overlapping into bottom section */}
            <div 
              className="relative w-full max-w-3xl mx-auto"
              style={{zIndex: 10}}
            >
              <div className="bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center" style={{aspectRatio: '16/9', background: '#df7a5e'}}>
                <div className="w-full h-full flex items-center justify-center p-4 md:p-8">
                  <Image 
                    src="/images/RefurnMoIcon.png" 
                    alt="RefurnMo Logo" 
                    width={500}
                    height={500}
                    className="max-w-[200px] sm:max-w-xs md:max-w-md w-full h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Half - Orange Background */}
        <div className="py-12 md:py-20 px-4" style={{backgroundColor: '#df7a5e', marginTop: '-260px', paddingTop: '280px'}}>
          <div className="max-w-6xl mx-auto text-center">
            <motion.div variants={fadeInUp} className="mb-16 md:mb-24 pt-4 md:pt-8">
              <div className="inline-block p-3 md:p-4 rounded-full bg-white/10 mb-4 md:mb-6">
                <FaRecycle className="text-3xl md:text-5xl text-white" />
              </div>
              <p className="text-xs md:text-sm uppercase tracking-wider mb-3 md:mb-4 text-white font-semibold px-4">
                WE DREAM OF A PLANET WITH
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#fffb9b] px-4" style={{fontFamily: "'Rammetto One', sans-serif", fontWeight: 400}}>
                no furniture waste
              </h2>
            </motion.div>

            {/* Stats Section */}
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-16 md:mt-32 pb-8"
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp} className="text-center px-4">
                <div className="inline-block p-3 md:p-4 rounded-full bg-white/10 mb-3 md:mb-4">
                  <FaRecycle className="text-3xl md:text-4xl text-white" />
                </div>
                <h3 className="text-3xl md:text-4xl text-white mb-2" style={{fontFamily: "'BBH Sans Bogle', sans-serif", fontWeight: 400}}>WE NEED</h3>
                <p className="text-lg md:text-xl font-semibold text-white mb-2 md:mb-3">FURNITURE TO BE SAVED</p>
                <p className="text-white/80 text-sm leading-relaxed" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                  We save good furniture from going to waste, through our platform and community.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="text-center px-4">
                <div className="inline-block p-3 md:p-4 rounded-full bg-white/10 mb-3 md:mb-4">
                  <FaUsers className="text-3xl md:text-4xl text-white" />
                </div>
                <h3 className="text-3xl md:text-4xl text-white mb-2" style={{fontFamily: "'BBH Sans Bogle', sans-serif", fontWeight: 400}}>WE NEED</h3>
                <p className="text-lg md:text-xl font-semibold text-white mb-2 md:mb-3">REGISTERED USERS</p>
                <p className="text-white/80 text-sm leading-relaxed" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                  Using the RefurnMo app around the metro, making sustainable choices easier.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="text-center px-4">
                <div className="inline-block p-3 md:p-4 rounded-full bg-white/10 mb-3 md:mb-4">
                  <FaHandshake className="text-3xl md:text-4xl text-white" />
                </div>
                <h3 className="text-3xl md:text-4xl text-white mb-2" style={{fontFamily: "'BBH Sans Bogle', sans-serif", fontWeight: 400}}>WE NEED</h3>
                <p className="text-lg md:text-xl font-semibold text-white mb-2 md:mb-3">BUSINESS PARTNERS</p>
                <p className="text-white/80 text-sm leading-relaxed" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                  Actively helping to save good furniture from going to waste.
                </p>
              </motion.div>
            </motion.div>

            {/* Meet the Team Button */}
            <motion.div 
              variants={fadeInUp}
              className="mt-16 flex justify-center"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Link 
                  href="/team"
                  className="inline-flex items-center gap-3 bg-white text-[#df7a5e] px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 group"
                >
                  Meet the Team
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* VALUES SECTION */}
      <motion.section
        className="py-20 px-4"
        style={{backgroundColor: '#f5f5dc'}}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div variants={fadeInUp} className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 md:mb-6 px-4" style={{color: '#df7a5e', fontFamily: "'Baloo 2', sans-serif", fontWeight: 800}}>
              Our Core Values
            </h2>
            <p className="text-sm md:text-md text-[#00615f] max-w-3xl mx-auto font-bold px-4">
              We believe in making sustainable choices accessible, affordable, and convenient for everyone.
            </p>
          </motion.div>

          <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8" variants={staggerContainer}>
            <motion.div 
              variants={fadeInUp}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6" style={{backgroundColor: '#df7a5e'}}>
                <FaLeaf className="text-3xl text-white" />
              </div>
              <h3 className="text-2xl mb-4" style={{color: '#df7a5e', fontFamily: "'Baloo 2', sans-serif", fontWeight: 800}}>
                Sustainability
              </h3>
              <p className="text-gray-600 leading-relaxed font-semibold">
                We&apos;re committed to reducing furniture waste and promoting circular economy practices.
              </p>
            </motion.div>

            <motion.div 
              variants={fadeInUp}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6" style={{backgroundColor: '#df7a5e'}}>
                <FaUsers className="text-3xl text-white" />
              </div>
              <h3 className="text-2xl mb-4" style={{color: '#df7a5e', fontFamily: "'Baloo 2', sans-serif", fontWeight: 800}}>
                Community
              </h3>
              <p className="text-gray-600 leading-relaxed font-semibold">
                We connect buyers and sellers in a trusted marketplace built on transparency.
              </p>
            </motion.div>

            <motion.div 
              variants={fadeInUp}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6" style={{backgroundColor: '#df7a5e'}}>
                <FaLightbulb className="text-3xl text-white" />
              </div>
              <h3 className="text-2xl mb-4" style={{color: '#df7a5e', fontFamily: "'Baloo 2', sans-serif", fontWeight: 800}}>
                Innovation
              </h3>
              <p className="text-gray-600 leading-relaxed font-semibold">
                We make furniture resale convenient with delivery and repair services.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* FOOTER WITH ELEGANT WAVE CURVE */}
      <footer className="relative mt-20">
        {/* Smooth Wave Transition */}
        <div 
          className="w-full relative"
          style={{
            height: '150px',
            background: '#df7a5e',
            clipPath: 'ellipse(100% 50% at 50% 100%)'
          }}
        />

        {/* Main Footer Content */}
        <div className="px-4 pb-12 pt-4" style={{backgroundColor: '#df7a5e'}}>
          <div className="max-w-6xl mx-auto">
            {/* Top Section - Brand Message */}
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                Join the RefurnMo Movement
              </h3>
              <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                Together, we can create a sustainable future where every piece of furniture gets a second chance.
              </p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <a 
                  href="https://www.facebook.com/profile.php?id=61579821945380"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white text-[#df7a5e] px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  <FaFacebook className="text-xl" />
                  Follow Our Journey
                </a>
                <a 
                  href="https://forms.gle/C3AgnjBZvPDmPRFn6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-[#df7a5e] transition-all duration-300"
                >
                  <FaEnvelope className="text-xl" />
                  Partnership Validation
                </a>
              </motion.div>
            </motion.div>

            {/* Footer Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 text-white pt-8 border-t border-white/20">
              
              {/* About Column */}
              <div className="text-center sm:text-left">
                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4" style={{fontFamily: 'Segoe UI, sans-serif'}}>RefurnMo</h3>
                <p className="text-sm leading-relaxed text-white/90 mb-3 md:mb-4" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                  Giving Furniture a Second Life
                </p>
                <div className="flex items-center gap-2 text-white/80 text-sm justify-center sm:justify-start">
                  <span>Mainly local in Davao City</span>
                </div>
              </div>

              {/* Quick Links */}
              <div className="text-center sm:text-left">
                <h4 className="text-lg font-bold mb-3 md:mb-4" style={{fontFamily: 'Segoe UI, sans-serif'}}>Explore</h4>
                <nav className="flex flex-col gap-2 md:gap-3 items-center sm:items-start">
                  <Link href="/" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-2">
                    <span>→</span> Home
                  </Link>
                  <Link href="/about" className="text-sm text-white hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-2">
                    <span>→</span> About Us
                  </Link>
                  <Link href="/team" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-2">
                    <span>→</span> Our Team
                  </Link>
                </nav>
              </div>

              {/* Contact Info */}
              <div className="text-center sm:text-left">
                <h4 className="text-lg font-bold mb-3 md:mb-4" style={{fontFamily: 'Segoe UI, sans-serif'}}>Get in Touch</h4>
                <div className="flex flex-col gap-2 md:gap-3 text-sm text-white/90 items-center sm:items-start" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                  <div className="flex items-start gap-2">
                    <FaMapMarkerAlt className="mt-1 text-white/80" />
                    <span>Davao City, Philippines</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaEnvelope className="text-white/80" />
                    <a href="mailto:refurnmo@gmail.com" className="hover:text-white transition-colors">
                      nmichaelandrei@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                  </div>
                </div>
              </div>

              {/* Social & Newsletter */}
              <div className="text-center sm:text-left">
                <h4 className="text-lg font-bold mb-3 md:mb-4" style={{fontFamily: 'Segoe UI, sans-serif'}}>Stay Connected</h4>
                <p className="text-sm text-white/90 mb-3 md:mb-4" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                  Follow us for updates on sustainable furniture solutions.
                </p>
                <div className="flex gap-3 justify-center sm:justify-start">
                  <a 
                    href="https://www.facebook.com/profile.php?id=61579821945380"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white hover:text-[#df7a5e] transition-all duration-300 hover:scale-110"
                  >
                    <FaFacebook className="text-xl" />
                  </a>
                  <a 
                    href="#"
                    className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white hover:text-[#df7a5e] transition-all duration-300 hover:scale-110"
                  >
                    <FaInstagram className="text-xl" />
                  </a>
                  <a 
                    href="mailto:refurnmo@gmail.com"
                    className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white hover:text-[#df7a5e] transition-all duration-300 hover:scale-110"
                  >
                    <FaEnvelope className="text-xl" />
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-8 border-t border-white/20">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/80" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                <p>© 2025 RefurnMo. All Rights Reserved.</p>
                <p className="flex items-center gap-2">
                  Transforming Furniture, Transforming Lives
                  <FaLeaf className="text-green-300" />
                </p>
              </div>
              <p className="text-xs text-white/60 text-center mt-4" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                Developed with passion by RefurnMo Development Team
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

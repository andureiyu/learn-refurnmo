'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { FaBars, FaTimes, FaFacebook, FaInstagram, FaEnvelope } from 'react-icons/fa';

export default function TeamPage() {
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
        staggerChildren: 0.15
      }
    }
  };

  const teamMembers = [
    {
      name: "Michael Andrei Niñora",
      role: "Front-End Developer & Creatives",
      image: "/images/andrei.png"
    },
    {
      name: "Tristan James Sintos",
      role: "UI/UX Designer & Social Media Manager",
      image: "/images/tristanan.png"
    },
    {
      name: "Meynard Roi Manuel",
      role: "Captions & Creatives",
      image: "/images/menars.png"
    }
  ];

  return (
    <div className="min-h-screen" style={{backgroundColor: '#f5f5dc'}}>
      {/* NAVBAR - Same as other pages */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-6xl px-4">
        <div className="bg-white/95 backdrop-blur-md rounded-full shadow-xl px-16 py-5">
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
              <Link href="/about" className="nav-link relative text-gray-700 font-bold py-2 transition-colors duration-300 hover:text-[#df7a5e] group">
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#df7a5e] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link href="/team" className="nav-link relative text-[#df7a5e] font-bold py-2 transition-colors duration-300 group">
                Team
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#df7a5e]"></span>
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
                className="block px-4 py-3 text-gray-700 hover:text-[#df7a5e] hover:bg-gray-50 rounded-2xl font-bold transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/team"
                className="block px-4 py-3 text-[#df7a5e] bg-gray-50 rounded-2xl font-bold transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Team
              </Link>
            </div>
          </motion.div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="pt-40 pb-20 px-4">
        <motion.div 
          className="max-w-6xl mx-auto text-center"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.h1 
            className="text-5xl md:text-6xl font-bold mb-6"
            style={{color: '#df7a5e', fontFamily: 'Segoe UI, sans-serif'}}
            variants={fadeInUp}
          >
            Project Startup Members
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl mb-16"
            style={{color: '#df7a5e', fontFamily: 'Segoe UI, sans-serif'}}
            variants={fadeInUp}
          >
            Lead and managed the development of RefurnMo Website.
          </motion.p>

          {/* Team Members Grid */}
          <div className="space-y-16">
            {/* Project Manager - Top Center */}
            <motion.div 
              className="flex justify-center"
              variants={fadeInUp}
            >
              <div className="text-center">
                <div 
                  className="relative w-64 h-64 mx-auto mb-6 rounded-[3rem] overflow-visible group cursor-pointer"
                  style={{backgroundColor: '#df7a5e'}}
                >
                  <div className="absolute inset-0 rounded-[3rem] overflow-hidden" style={{backgroundColor: '#df7a5e'}}>
                    <Image
                      src={teamMembers[0].image}
                      alt={teamMembers[0].name}
                      width={256}
                      height={320}
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-auto transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-2"
                      style={{objectFit: 'contain', objectPosition: 'bottom'}}
                    />
                  </div>
                </div>
                <h3 
                  className="text-xl font-bold mb-2"
                  style={{color: '#df7a5e', fontFamily: 'Segoe UI, sans-serif'}}
                >
                  {teamMembers[0].name}
                </h3>
                <p 
                  className="text-base"
                  style={{color: '#df7a5e', fontFamily: 'Segoe UI, sans-serif'}}
                >
                  {teamMembers[0].role}
                </p>
              </div>
            </motion.div>

            {/* DevOps Engineer & QA Tester - Bottom Row */}
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto"
              variants={staggerContainer}
            >
              {teamMembers.slice(1).map((member, index) => (
                <motion.div 
                  key={index}
                  className="text-center"
                  variants={fadeInUp}
                >
                  <div 
                    className="relative w-64 h-64 mx-auto mb-6 rounded-[3rem] overflow-visible group cursor-pointer"
                    style={{backgroundColor: '#df7a5e'}}
                  >
                    <div className="absolute inset-0 rounded-[3rem] overflow-hidden" style={{backgroundColor: '#df7a5e'}}>
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={256}
                        height={320}
                        className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-auto transition-transform duration-500 ease-out ${index === 1 ? '' : 'group-hover:scale-110 group-hover:rotate-2'}`}
                        style={{objectFit: 'contain', objectPosition: 'bottom'}}
                      />
                    </div>
                  </div>
                  <h3 
                    className="text-xl font-bold mb-2"
                    style={{color: '#df7a5e', fontFamily: 'Segoe UI, sans-serif'}}
                  >
                    {member.name}
                  </h3>
                  <p 
                    className="text-base"
                    style={{color: '#df7a5e', fontFamily: 'Segoe UI, sans-serif'}}
                  >
                    {member.role}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Footer with Diagonal Wave Design - Like Blue Reference */}
      <footer className="relative mt-32">
        {/* Diagonal Wave Background - Single smooth curve */}
        <div 
          className="w-full h-64 relative"
          style={{
            background: 'linear-gradient(to bottom right, transparent 0%, transparent 49.9%, #df7a5e 50%, #df7a5e 100%)',
            clipPath: 'polygon(0 40%, 100% 0%, 100% 100%, 0% 100%)'
          }}
        />

        {/* Main Footer Content */}
        <div className="px-4 pb-12 pt-4" style={{backgroundColor: '#df7a5e'}}>
          <div className="max-w-6xl mx-auto">
            {/* Main Footer Content */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 text-white pt-8">
              
              {/* About Section */}
              <div className="text-center sm:text-left">
                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4" style={{fontFamily: 'Segoe UI, sans-serif'}}>RefurnMo</h3>
                <p className="text-sm leading-relaxed opacity-90" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                  Giving Furniture a Second Life. A social impact platform connecting sellers and buyers for sustainable furniture solutions.
                </p>
              </div>

              {/* Quick Links */}
              <div className="text-center sm:text-left">
                <h4 className="text-lg font-bold mb-3 md:mb-4" style={{fontFamily: 'Segoe UI, sans-serif'}}>Quick Links</h4>
                <nav className="flex flex-col gap-2 items-center sm:items-start">
                  <Link href="/" className="text-sm opacity-90 hover:opacity-100 transition-opacity" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                    Home
                  </Link>
                  <Link href="/about" className="text-sm opacity-90 hover:opacity-100 transition-opacity" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                    About
                  </Link>
                  <Link href="/team" className="text-sm opacity-90 hover:opacity-100 transition-opacity" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                    Team
                  </Link>
                </nav>
              </div>

              {/* Contact */}
              <div className="text-center sm:text-left">
                <h4 className="text-lg font-bold mb-3 md:mb-4" style={{fontFamily: 'Segoe UI, sans-serif'}}>Contact</h4>
                <div className="flex flex-col gap-2 text-sm opacity-90 items-center sm:items-start" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                  <p>Davao City, Philippines</p>
                  <p>refurnmo@gmail.com</p>
                  <p>+63 123 456 7890</p>
                </div>
              </div>

              {/* Social Media */}
              <div className="text-center sm:text-left">
                <h4 className="text-lg font-bold mb-3 md:mb-4" style={{fontFamily: 'Segoe UI, sans-serif'}}>Follow Us</h4>
                <div className="flex gap-4 justify-center sm:justify-start">
                  <a 
                    href="https://www.facebook.com/share/p/175GmsBwYe/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all"
                  >
                    <FaFacebook className="text-xl text-white" />
                  </a>
                  <a 
                    href="#" 
                    className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all"
                  >
                    <FaInstagram className="text-xl text-white" />
                  </a>
                  <a 
                    href="#" 
                    className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all"
                  >
                    <FaEnvelope className="text-xl text-white" />
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-8 border-t border-white/20 text-center">
              <p className="text-sm text-white opacity-80" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                © 2025 RefurnMo. All Rights Reserved.
              </p>
              <p className="text-xs text-white opacity-70 mt-2" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                Developed by RefurnMo Development Team
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

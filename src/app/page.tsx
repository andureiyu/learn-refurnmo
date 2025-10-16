'use client';

/// <reference path="../../lordicon.d.ts" />

import { motion } from 'framer-motion';
import { FaFacebook, FaInstagram, FaEnvelope, FaBars, FaTimes, FaChevronDown, FaArrowRight, FaMapMarkerAlt } from 'react-icons/fa';
import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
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
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen" style={{backgroundColor: 'white'}}>
      {/* ROUNDED PILL NAVBAR */}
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
                className="block px-4 py-3 text-gray-700 hover:text-[#df7a5e] hover:bg-gray-50 rounded-2xl font-bold transition-all duration-300"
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

      {/* Hero Section - Clean Centered Layout */}
      <section className="relative min-h-screen flex items-center justify-center py-24 overflow-hidden" style={{background: 'linear-gradient(135deg, #ec7c94 0%, #f7a58b 50%, #ffc89f 100%)'}}>
        
        {/* Animated Wave Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="wave" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M0 50 Q25 30, 50 50 T100 50" fill="none" stroke="white" strokeWidth="2" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#wave)" />
          </svg>
        </div>

        {/* Main Content Container - Centered */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-8 md:px-16 text-center">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="space-y-6"
          >
            {/* Main Heading - Fun Artistic Style */}
            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-black leading-none text-white"
              style={{
                fontFamily: "'Baloo 2', sans-serif",
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
                textShadow: '4px 4px 0px rgba(0,0,0,0.2), 8px 8px 0px rgba(0,0,0,0.1)'
              }}
              variants={fadeInUp}
            >
              Give old
              <br />
              furniture
              <br />
              a second life
            </motion.h1>

            {/* Subheading */}
            <motion.h2
              className="text-sm md:text-lg font-bold text-white leading-relaxed max-w-2xl mx-auto"
              style={{
                fontFamily: "'Baloo 2', sans-serif",
                textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
              }}
              variants={fadeInUp}
            >
              Buy, Sell, Repair, and Upcycle all in one platform.
            </motion.h2>

            {/* CTA Button */}
            <motion.div variants={fadeInUp} className="pt-6">
              <a 
                href="https://www.facebook.com/photo?fbid=122106984686994064&set=a.122106983648994064" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-white px-10 py-5 rounded-full text-lg font-bold transition-all duration-300 shadow-2xl hover:shadow-3xl hover:scale-105" 
                style={{backgroundColor: '#df7a5e', textDecoration: 'none', fontFamily: 'Segoe UI, sans-serif'}}
              >
                <span>Our Goal</span>
                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <FaChevronDown className="text-white/70 text-2xl" />
        </motion.div>
      </section>

      {/* Full Screen Banner Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/images/REFURNMO_BANNER.jpg)',
            backgroundAttachment: 'fixed'
          }}
        />
        {/* Enhanced gradient overlay for cinematic lighting */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-black/30" />
        
        {/* Subtle light rays effect */}
        <div className="absolute top-0 left-1/4 w-96 h-96 opacity-20">
          <div className="w-full h-full bg-gradient-radial from-white/40 via-white/10 to-transparent rounded-full blur-3xl" />
        </div>
        
        {/* Enhanced floating elements over banner */}
        <motion.div
          className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center z-10 px-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.div
            className="backdrop-blur-2xl rounded-3xl border border-white/40 shadow-2xl px-8 md:px-16 py-10 md:py-12"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.10) 100%)',
              boxShadow: '0 30px 60px -12px rgba(0, 0, 0, 0.5), inset 0 2px 0 rgba(255, 255, 255, 0.25)'
            }}
            whileHover={{ 
              scale: 1.03,
              y: -5,
              boxShadow: '0 40px 80px -12px rgba(0, 0, 0, 0.6), inset 0 2px 0 rgba(255, 255, 255, 0.35)',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.14) 100%)'
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <motion.p 
              className="text-white text-2xl md:text-4xl lg:text-5xl font-light tracking-wider"
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 300,
                letterSpacing: '0.05em',
                textShadow: '0 4px 12px rgba(0, 0, 0, 0.4), 0 2px 4px rgba(0, 0, 0, 0.3)'
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Transforming Furniture,
              <br />
              <span style={{ fontWeight: 400 }}>Transforming Lives</span>
            </motion.p>
            <motion.div 
              className="mt-6 h-0.5 bg-gradient-to-r from-transparent via-white/70 to-transparent mx-auto rounded-full"
              style={{ width: '60%' }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* What is RefurnMo Section - Redesigned */}
      <section className="relative py-24 px-4 overflow-hidden" style={{backgroundColor: '#f5f5dc'}}>
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <motion.div 
            className="absolute top-20 right-20 w-96 h-96 rounded-full"
            style={{background: 'radial-gradient(circle, rgba(223, 122, 94, 0.05) 0%, transparent 70%)'}}
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-20 left-20 w-64 h-64 rounded-full"
            style={{background: 'radial-gradient(circle, rgba(223, 122, 94, 0.08) 0%, transparent 70%)'}}
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
        </div>

        <motion.div
          className="max-w-7xl mx-auto relative z-10"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {/* Main content in a card-like design */}
          <motion.div
            className="bg-white rounded-3xl shadow-2xl p-12 md:p-16 relative overflow-hidden"
            variants={fadeInUp}
          >
            {/* Decorative corner accents - All 4 corners */}
            {/* Top Right */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
              <div 
                className="w-full h-full rounded-bl-full"
                style={{backgroundColor: '#df7a5e'}}
              />
            </div>
            
            {/* Top Left */}
            <div className="absolute top-0 left-0 w-32 h-32 opacity-10">
              <div 
                className="w-full h-full rounded-br-full"
                style={{backgroundColor: '#df7a5e'}}
              />
            </div>
            
            {/* Bottom Right */}
            <div className="absolute bottom-0 right-0 w-32 h-32 opacity-10">
              <div 
                className="w-full h-full rounded-tl-full"
                style={{backgroundColor: '#df7a5e'}}
              />
            </div>
            
            {/* Bottom Left */}
            <div className="absolute bottom-0 left-0 w-32 h-32 opacity-10">
              <div 
                className="w-full h-full rounded-tr-full"
                style={{backgroundColor: '#df7a5e'}}
              />
            </div>
            
            <div className="text-center relative z-10">
              <motion.h2
                className="text-4xl md:text-6xl mb-12"
                style={{color: '#df7a5e', fontFamily: "'Baloo 2', sans-serif", fontWeight: 800}}
                variants={fadeInUp}
              >
                What is RefurnMo?
              </motion.h2>
              
              <motion.div
                className="w-24 h-1 mx-auto mb-12 rounded-full"
                style={{backgroundColor: '#df7a5e'}}
                variants={fadeInUp}
              />
              
              <motion.p
                className="text-xl md:text-2xl leading-relaxed max-w-5xl mx-auto text-gray-700 mb-8"
                style={{color: '#df7a5e', fontFamily: "'Baloo 2', sans-serif", fontWeight: 800}}
                variants={fadeInUp}
              >
                RefurnMo connects sellers of pre-loved furniture with buyers looking for affordable, unique, and sustainable pieces.
              </motion.p>
              
              <motion.p
                className="text-lg md:text-xl leading-relaxed max-w-4xl mx-auto text-gray-600"
                style={{color: '#df7a5e', fontFamily: "'Baloo 2', sans-serif", fontWeight: 800}}
                variants={fadeInUp}
              >
                With delivery and repair partners, we make the whole process smooth, convenient, and eco-friendly. Instead of letting old furniture go to waste, we give it a second chance at life.
              </motion.p>
              
              {/* Call-to-action button */}
              <motion.div 
                className="flex justify-center mt-12"
                variants={fadeInUp}
              >
                <motion.a
                  href="https://www.facebook.com/share/p/175GmsBwYe/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-10 py-4 rounded-full text-lg font-semibold text-white shadow-lg transition-all duration-300"
                  style={{backgroundColor: '#df7a5e', fontFamily: 'Baloo 2, sans-serif'}}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 20px 40px -12px rgba(223, 122, 94, 0.5)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More from Our Facebook Page
                  <FaFacebook className="text-xl" />
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-3xl md:text-5xl text-center mb-20"
            style={{color: '#df7a5e', fontFamily: "'Baloo 2', sans-serif", fontWeight: 800}}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            How RefurnMo Works ?
          </motion.h2>
          
          <div className="space-y-8 max-w-4xl mx-auto">
            {[
              {
                icon: (
                  <div className="w-16 h-16 flex items-center justify-center">
                    {/* @ts-expect-error lord-icon is a custom web component */}
                    <lord-icon
                      src="https://cdn.lordicon.com/jgnvfzqg.json"
                      trigger="hover"
                      colors="primary:#ffffff"
                      style={{width:"48px", height:"48px"}}
                    />
                  </div>
                ),
                title: "List Furniture",
                description: "Sellers post their unused or discarded items."
              },
              {
                icon: (
                  <div className="w-16 h-16 flex items-center justify-center">
                    {/* @ts-expect-error lord-icon is a custom web component */}
                    <lord-icon
                      src="https://cdn.lordicon.com/fkdzyfle.json"
                      trigger="hover"
                      colors="primary:#ffffff"
                      style={{width:"48px", height:"48px"}}
                    />
                  </div>
                ),
                title: "Discover Finds",
                description: "Buyers browse for affordable and unique furniture."
              },
              {
                icon: (
                  <div className="w-16 h-16 flex items-center justify-center">
                    {/* @ts-expect-error lord-icon is a custom web component */}
                    <lord-icon
                      src="https://cdn.lordicon.com/fwkrbvja.json"
                      trigger="hover"
                      colors="primary:#ffffff"
                      style={{width:"80px", height:"80px"}}
                    />
                  </div>
                ),
                title: "Repair & Refurbish",
                description: "Partner upholstery shops give items new life."
              },
              {
                icon: (
                  <div className="w-16 h-16 flex items-center justify-center">
                    {/* @ts-expect-error lord-icon is a custom web component */}
                    <lord-icon
                      src="https://cdn.lordicon.com/ktsahwvc.json"
                      trigger="hover"
                      colors="primary:#ffffff"
                      style={{width:"48px", height:"48px"}}
                    />
                  </div>
                ),
                title: "Delivery Made Easy",
                description: "Logistics partners handle pick-up and drop-off."
              }
            ].map((step, index) => (
              <motion.div 
                key={index}
                className="p-8 md:p-12 rounded-3xl shadow-xl text-white"
                style={{
                  backgroundColor: '#df7a5e'
                }}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  transition: { 
                    delay: index * 0.15,
                    duration: 0.5,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }
                }}
                viewport={{ once: true, amount: 0.4 }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.35)",
                  transition: { duration: 0.3 }
                }}
              >
                <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
                  <div className="flex-shrink-0">
                    {step.icon}
                  </div>
                  <div className="text-center md:text-left flex-1">
                    <div className="inline-block px-4 py-1 rounded-full text-sm font-semibold mb-3" style={{backgroundColor: 'rgba(255, 255, 255, 0.2)', color: '#ffffff', fontFamily: 'Segoe UI, sans-serif'}}>
                      {index === 2 || index === 3 ? 'We could' : `Step ${index + 1}`}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-3" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                      {step.title}
                    </h3>
                    <p className="text-white/90 text-lg leading-relaxed" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Propositions Section */}
      <section className="py-20 px-4" style={{backgroundColor: '#f5f5dc'}}>
        <motion.div 
          className="max-w-6xl mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2 
            className="text-3xl md:text-5xl font-bold font-poppins text-center mb-16"
            style={{color: '#df7a5e', fontFamily: "'Baloo 2', sans-serif", fontWeight: 800}}
            variants={fadeInUp}
          >
            Why Choose RefurnMo?
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: (
                  <div>
                    {/* @ts-expect-error lord-icon is a custom web component */}
                    <lord-icon
                      src="https://cdn.lordicon.com/qhgmphtg.json"
                      trigger="hover"
                      colors="primary:#df7a5e"
                      style={{width:"48px", height:"48px"}}
                    />
                  </div>
                ),
                title: "Earn from unused furniture instead of throwing it away"
              },
              {
                icon: (
                  <div>
                    {/* @ts-expect-error lord-icon is a custom web component */}
                    <lord-icon
                      src="https://cdn.lordicon.com/jgnvfzqg.json"
                      trigger="hover"
                      colors="primary:#df7a5e"
                      style={{width:"48px", height:"48px"}}
                    />
                  </div>
                ),
                title: "Reduce waste & support sustainability"
              },
              {
                icon: (
                  <div>
                    {/* @ts-expect-error lord-icon is a custom web component */}
                    <lord-icon
                      src="https://cdn.lordicon.com/skpqewwt.json"
                      trigger="hover"
                      colors="primary:#df7a5e"
                      style={{width:"80px", height:"80px"}}
                    />
                  </div>
                ),
                title: "Affordable, stylish, and unique pieces for buyers"
              },
              {
                icon: (
                  <div>
                    {/* @ts-expect-error lord-icon is a custom web component */}
                    <lord-icon
                      src="https://cdn.lordicon.com/jkpegboq.json"
                      trigger="hover"
                      colors="primary:#df7a5e"
                      style={{width:"60px", height:"60px"}}
                    />
                  </div>
                ),
                title: "Convenient repair and delivery services through trusted partners"
              }
            ].map((value, index) => (
              <motion.div 
                key={index}
                className="p-8 rounded-2xl text-center hover:shadow-lg transition-all duration-300"
                style={{
                  backgroundColor: 'white',
                  border: '1px solid rgba(223, 122, 94, 0.1)'
                }}
                variants={fadeInUp}
                whileHover={{ scale: 1.02 }}
              >
                <div className="mb-6 flex justify-center">
                  {value.icon}
                </div>
                <p className="text-gray-800 font-semibold text-lg leading-relaxed">
                  {value.title}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4" style={{backgroundColor: 'white'}}>
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2 
            className="text-3xl md:text-5xl font-bold mb-8"
            style={{fontFamily: 'Segoe UI, sans-serif', color: '#df7a5e'}}
            variants={fadeInUp}
          >
            Be Part of the Movement
          </motion.h2>
          
          <motion.p 
            className="text-xl mb-10 leading-relaxed max-w-3xl mx-auto"
            style={{fontFamily: 'Segoe UI, sans-serif', color: 'rgba(223, 122, 94, 0.9)'}}
            variants={fadeInUp}
          >
            Help us create a future where furniture doesn&apos;t go to waste. Join our growing community and support sustainable living today.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={fadeInUp}
          >
            <button className="px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2" style={{backgroundColor: '#df7a5e', color: 'white'}}>
              <FaFacebook />
              Facebook
            </button>
            <button className="px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2" style={{backgroundColor: 'transparent', border: '2px solid #df7a5e', color: '#df7a5e'}} onMouseEnter={(e) => {e.currentTarget.style.backgroundColor = '#df7a5e'; e.currentTarget.style.color = 'white';}} onMouseLeave={(e) => {e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#df7a5e';}}>
              <FaEnvelope />
              Contact Us
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer with Smooth Wave Curve */}
      <footer className="relative mt-16">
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
            {/* Footer Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 text-white pt-8 border-t border-white/20">
              
              {/* About Column */}
              <div className="text-center sm:text-left">
                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4" style={{fontFamily: 'Segoe UI, sans-serif'}}>RefurnMo</h3>
                <p className="text-sm leading-relaxed text-white/90 mb-3 md:mb-4" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                  Giving Furniture a Second Life
                </p>
                <div className="text-white/80 text-sm space-y-1" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                  <Link 
                    href="/team"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors duration-300"
                  >
                    Meet the Developers
                    <FaArrowRight className="text-xs" />
                  </Link>
                </div>
              </div>

              {/* Quick Links */}
              <div className="text-center sm:text-left">
                <h4 className="text-lg font-bold mb-3 md:mb-4" style={{fontFamily: 'Segoe UI, sans-serif'}}>Explore</h4>
                <nav className="flex flex-col gap-2 md:gap-3 items-center sm:items-start">
                  <Link href="/" className="text-sm text-white hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-2" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                    <span>→</span> Home
                  </Link>
                  <Link href="/about" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-2" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                    <span>→</span> About Us
                  </Link>
                  <Link href="/team" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-2" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                    <span>→</span> Our Team
                  </Link>
                </nav>
              </div>

              {/* Contact Info */}
              <div className="text-center sm:text-left">
                <h4 className="text-lg font-bold mb-3 md:mb-4" style={{fontFamily: 'Segoe UI, sans-serif'}}>Get in Touch</h4>
                <div className="flex flex-col gap-2 md:gap-3 text-sm text-white/90" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                  <div className="flex items-start gap-2">
                    <FaMapMarkerAlt className="mt-1 text-white/80" />
                    <span>Davao City, Philippines</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaEnvelope className="text-white/80" />
                    <a href="mailto:nmichaelandrei@gmail.com" className="hover:text-white transition-colors">
                      nmichaelandrei@gmail.com
                    </a>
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
                    href="mailto:nmichaelandrei@gmail.com"
                    className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white hover:text-[#df7a5e] transition-all duration-300 hover:scale-110"
                  >
                    <FaEnvelope className="text-xl" />
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-8 border-t border-white/20">
              <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-sm text-white/80" style={{fontFamily: 'Segoe UI, sans-serif'}}>
                <p>© 2025 RefurnMo. All Rights Reserved.</p>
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

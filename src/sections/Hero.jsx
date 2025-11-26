import React from 'react'
import { motion } from 'framer-motion'
import Button from '../components/ui/Button'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  }

  // Import your profile picture
  let profileImage;
  try {
    profileImage = new URL('../assets/images/bob3.jpg', import.meta.url).href;
  } catch (error) {
    profileImage = null;
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-blue-100 dark:from-dark-800 dark:to-dark-900">
      <div className="container-custom">
        <motion.div
          className="text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Profile Image - UPDATED with your picture */}
          <motion.div
            className="w-32 h-32 mx-auto mb-8 rounded-full shadow-2xl overflow-hidden border-4 border-white dark:border-dark-700"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {profileImage ? (
              <img
                src={profileImage}
                alt="Bob Mochama"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full rounded-full bg-gradient-to-r from-primary-500 to-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                BM
              </div>
            )}
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6"
            variants={itemVariants}
          >
            Bob Mochama
          </motion.h1>

          <motion.h2
            className="text-2xl md:text-3xl text-primary-600 dark:text-primary-400 mb-6 font-medium"
            variants={itemVariants}
          >
            Software Developer & Cybersecurity Enthusiast
          </motion.h2>

          <motion.p
            className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Crafting secure, scalable digital solutions while protecting systems from modern threats. 
            Bridging development and security for comprehensive technology solutions.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            variants={itemVariants}
          >
            <Button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work
            </Button>
            <Button
              variant="outline"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Me
            </Button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
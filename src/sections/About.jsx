import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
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

  // Import the specific profile picture
  const profileImage = import.meta.glob('../assets/images/bob3.jpg', { eager: true });
  const profileImagePath = Object.keys(profileImage).length > 0 
    ? Object.keys(profileImage)[0] 
    : null;

  return (
    <section id="about" className="section-padding bg-white dark:bg-dark-900">
      <div className="container-custom">
        <motion.div
          className="grid lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Image Section */}
          <motion.div
            className="relative"
            variants={itemVariants}
          >
            <div className="relative w-80 h-80 mx-auto">
              {/* Profile Picture - Dynamic */}
              {profileImagePath ? (
                <img
                  src={new URL(profileImagePath, import.meta.url).href}
                  alt="Bob Mochama"
                  className="w-full h-full rounded-2xl object-cover shadow-2xl"
                />
              ) : (
                // Fallback placeholder
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-primary-400 to-blue-600 flex items-center justify-center text-white text-2xl font-bold shadow-2xl text-center p-4">
                  Bob Mochama
                </div>
              )}
              
              {/* Decorative Elements */}
              <motion.div
                className="absolute -top-4 -left-4 w-24 h-24 bg-primary-200 dark:bg-primary-800 rounded-2xl -z-10"
                animate={{ rotate: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div
                className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-200 dark:bg-blue-800 rounded-2xl -z-10"
                animate={{ rotate: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              />
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            className="space-y-6"
            variants={itemVariants}
          >
            <motion.h2
              className="text-4xl font-bold text-gray-900 dark:text-white"
              variants={itemVariants}
            >
              About Me
            </motion.h2>

            <motion.div
              className="space-y-4 text-lg text-gray-600 dark:text-gray-300 leading-relaxed"
              variants={itemVariants}
            >
              <p>
                I'm a passionate Software Developer and Cybersecurity Technician based in 
                <span className="text-primary-600 dark:text-primary-400 font-semibold"> Nairobi, Kenya</span>. 
                With expertise in both development and security, I create robust applications while ensuring 
                they're protected against modern cyber threats.
              </p>
              
              <p>
                My journey in technology started with a curiosity about how things work, which evolved into 
                a passion for building secure, efficient, and user-friendly digital solutions. I believe in 
                the power of code to transform ideas into reality while maintaining the highest security standards.
              </p>

              <p>
                When I'm not coding or securing systems, you'll find me exploring new technologies, 
                contributing to open-source projects, or sharing knowledge with the developer community.
              </p>
            </motion.div>

            {/* Location */}
            <motion.div
              className="flex items-center space-x-2 text-primary-600 dark:text-primary-400"
              variants={itemVariants}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">Nairobi, Kenya</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
import React from 'react'
import { motion } from 'framer-motion'

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React", "Vue.js", "TypeScript", "Tailwind CSS", "Next.js", "HTML/CSS", "JavaScript ES6+"]
    },
    {
      title: "Backend",
      skills: ["Node.js", "Python", "Express.js", "Django", "REST APIs", "GraphQL", "FastAPI"]
    },
    {
      title: "Database",
      skills: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Firebase", "SQLite", "InfluxDB"]
    },
    {
      title: "DevOps",
      skills: ["Docker", "AWS", "CI/CD", "Git", "Linux", "Nginx", "Kubernetes"]
    },
    {
      title: "Cybersecurity Tools",
      skills: ["Wireshark", "Metasploit", "Nmap", "Burp Suite", "Kali Linux", "OSSEC", "Snort"]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
      }
    }
  }

  const categoryVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  }

  const skillVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1
    }
  }

  return (
    <section id="skills" className="section-padding bg-white dark:bg-dark-900">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Technical Skills
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A comprehensive set of skills spanning software development, cybersecurity, 
            and modern DevOps practices.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className="bg-gray-50 dark:bg-dark-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              variants={categoryVariants}
              whileHover={{ y: -4 }}
            >
              <h3 className="text-xl font-bold text-primary-600 dark:text-primary-400 mb-4 text-center">
                {category.title}
              </h3>
              
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    className="bg-white dark:bg-dark-700 rounded-lg px-4 py-3 text-center shadow-sm"
                    variants={skillVariants}
                    transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                    whileHover={{ 
                      scale: 1.05,
                      backgroundColor: "rgb(59, 130, 246)",
                      color: "white"
                    }}
                  >
                    <span className="font-medium text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors duration-300">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
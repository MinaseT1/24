"use client"

import React from "react"
import { motion } from "framer-motion"
import { Users, Target, Award, BookOpen, Code, Lightbulb } from "lucide-react"

const AboutSection = () => {
  const stats = [
    { number: "500+", label: "Students Trained", icon: Users },
    { number: "6", label: "Months Program", icon: BookOpen },
    { number: "2-8", label: "Grade Levels", icon: Target },
    { number: "100%", label: "Hands-on Learning", icon: Code },
  ]

  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We foster creative thinking and problem-solving skills through cutting-edge technology education."
    },
    {
      icon: Users,
      title: "Community",
      description: "Building a strong community of young learners and future tech leaders in Hawassa and beyond."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to delivering high-quality education that prepares students for the digital future."
    }
  ]

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gray-900 to-black"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Who We Are
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-white to-gray-300 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            24 Technology and Business PLC is a pioneering educational institution dedicated to empowering young minds through comprehensive coding and technology education in Hawassa, Ethiopia.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-white mb-6">
              Shaping Tomorrow&apos;s Digital Leaders
            </h3>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                We believe technology is the language of the future, and we are here to teach it, build with it, and help others grow through it.
              </p>
              <p>
               For the past 10 years, we have been delivering coding and programming training in Addis Ababa and Hawassa, reaching kids as young as Grade 2 and preparing high school students for careers in computer science. Our training programs are practical, engaging, and designed to spark creativity and problem-solving skills.
              </p>
              <p>
                But we don’t stop at training. As a growing tech company, we now provide businesses with the tools they need to succeed in the digital world. From website development to social media management and digital presence building, 24 Technology is your partner in the journey toward growth and visibility.
              </p>
              <p>
               At the heart of our work is a commitment to education, innovation, and impact. Whether we are training young coders or helping a business grow online, we aim to build a stronger digital future for Ethiopia.
              </p>
            </div>
          </motion.div>

          {/* Right Content - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/20 text-center hover:shadow-xl hover:bg-white/15 transition-all duration-300"
              >
                <stat.icon className="w-8 h-8 text-white mx-auto mb-3" />
                <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-gray-300 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl font-bold text-white mb-4">Our Core Values</h3>
          <p className="text-gray-300 max-w-2xl mx-auto">
            These principles guide everything we do and shape the learning experience we provide to our students.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 * index }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/20 text-center hover:shadow-xl hover:bg-white/15 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-white to-gray-300 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <value.icon className="w-8 h-8 text-black" />
              </div>
              <h4 className="text-xl font-bold text-white mb-4">{value.title}</h4>
              <p className="text-gray-300 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection
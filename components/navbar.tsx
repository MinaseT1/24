"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Home, Menu, X, Layers, User } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface NavItem {
  name: string
  href: string
  icon: React.ElementType
}

interface TransparentNavBarProps {
  items?: NavItem[]
  className?: string
}

const defaultNavItems = [
  { name: "Home", href: "#home", icon: Home },
  { name: "Services", href: "#services", icon: Layers },
  { name: "About", href: "#about", icon: User },
];

export function TransparentNavBar({ items = defaultNavItems, className }: TransparentNavBarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeItem, setActiveItem] = useState(items[0].name)

  // Smooth scroll function with precise alignment
  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const targetId = href.substring(1)
      const targetElement = document.getElementById(targetId)
      
      if (targetElement) {
        // Responsive navbar height calculation
        const getNavbarHeight = () => {
          if (window.innerWidth <= 480) return 70
          if (window.innerWidth <= 768) return 80
          return 100
        }
        
        const navbarHeight = getNavbarHeight()
        const targetPosition = targetElement.offsetTop - navbarHeight
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        })
      }
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
      
      // Update active section based on scroll position
      const sections = items.map(item => item.href.substring(1))
      
      // Responsive navbar height calculation
      const getNavbarHeight = () => {
        if (window.innerWidth <= 480) return 70
        if (window.innerWidth <= 768) return 80
        return 100
      }
      
      const navbarHeight = getNavbarHeight()
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i])
        if (section) {
          const sectionTop = section.offsetTop - navbarHeight - 50
          if (window.scrollY >= sectionTop) {
            const correspondingItem = items.find(item => item.href === `#${sections[i]}`)
            if (correspondingItem && activeItem !== correspondingItem.name) {
              setActiveItem(correspondingItem.name)
            }
            break
          }
        }
      }
    }

    const handleResize = () => {
      // Trigger scroll handler to recalculate positions on resize
      handleScroll()
    }

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("resize", handleResize)
    
    // Initial call to set correct active section
    handleScroll()
    
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleResize)
    }
  }, [items, activeItem])

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "mt-4 rounded-full border transition-all duration-300",
            isScrolled
              ? "border-white/20 bg-black/60 backdrop-blur-xl shadow-lg shadow-black/10"
              : "border-white/10 bg-white/5 backdrop-blur-md"
          )}
        >
          <div className="flex h-16 items-center justify-between px-6">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2"
            >
              <Link href="/" className="flex items-center gap-2">
                <img src="/24logo1.png" alt="Logo" className="h-12 w-20" />
               
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {items.map((item) => {
                const Icon = item.icon
                const isActive = activeItem === item.name

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      setActiveItem(item.name)
                      scrollToSection(item.href)
                    }}
                    className="relative px-4 py-2 rounded-full transition-colors"
                  >
                    <motion.div
                      className="flex items-center gap-2 text-sm font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon className="h-4 w-4" />
                      <span className={cn(
                        "transition-colors",
                        isActive ? "text-white" : "text-white/70 hover:text-white"
                      )}>
                        {item.name}
                      </span>
                    </motion.div>

                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 rounded-full bg-white/10 -z-10"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </a>
                )
              })}
            </div>


            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white p-2"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden mt-2 overflow-hidden rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl"
            >
              <div className="p-4 space-y-2">
                {items.map((item) => {
                  const Icon = item.icon
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault()
                        setActiveItem(item.name)
                        scrollToSection(item.href)
                        setIsMobileMenuOpen(false)
                      }}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors",
                        activeItem === item.name
                          ? "bg-white/10 text-white"
                          : "text-white/70 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{item.name}</span>
                    </a>
                  )
                })}
                
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

export default function TransparentNavBarDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <TransparentNavBar />
      
      <div className="relative pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6"
          >
            Modern Transparent
            <br />
            <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Navigation Bar
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl text-white/70 mb-8 max-w-2xl mx-auto"
          >
            A sleek, glassmorphic navigation component with smooth animations and responsive design
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:shadow-lg hover:shadow-white/20 transition-all">
              Get Started
            </button>
            <button className="px-8 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-white font-semibold hover:bg-white/10 transition-all">
              Learn More
            </button>
          </motion.div>
        </div>

        <div className="mt-32 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Glassmorphism", desc: "Beautiful frosted glass effect" },
            { title: "Smooth Animations", desc: "Powered by Framer Motion" },
            { title: "Fully Responsive", desc: "Works on all screen sizes" },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1, duration: 0.6 }}
              className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              <h3 className="text-xl font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-white/60">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

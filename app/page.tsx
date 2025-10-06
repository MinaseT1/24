"use client"

import { useState } from "react"
import Hero from "@/components/neural-network-hero"
import AboutSection from "@/components/about-section"
import { Bento3Section } from "@/components/bento-monochrome-1"
import ImageGallery from "@/components/image-gallery"
import FaqMonochrome from "@/components/faq-monocrhome"
import Footer from "@/components/footer"
import { RegistrationModal } from "@/components/registration-modal"

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="min-h-screen">
      <section id="home">
        <Hero
          title="Learning To Learn"
          description="24 Technology and Business PLC offers comprehensive coding education for students from Grade 2-8 and beyond. We're pioneering early coding education in Hawassa, building the next generation of digital innovators through hands-on programming fundamentals, web development, and real-world projects."
          badgeText="Coding Education"
          badgeLabel="Pioneer"
          ctaButtons={[
            { text: "Start Learning", onClick: () => setIsModalOpen(true), primary: true }
          ]}
          microDetails={["10+ Years Experience", "200+ Graduates", "Award Winning"]}
        />
      </section>
      <section id="services">
        <Bento3Section />
      </section>
      <section id="about">
        <AboutSection />
        <ImageGallery />
      </section>
      <FaqMonochrome />
      <Footer />
      
      <RegistrationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}

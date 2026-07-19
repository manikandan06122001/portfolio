import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import FeaturedProject from './components/FeaturedProject';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import DevProcessSection from './components/DevProcessSection';
import WhyHireSection from './components/WhyHireSection';
import ServicesSection from './components/ServicesSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'featured', 'projects', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans antialiased selection:bg-indigo-600/30 selection:text-indigo-200 relative overflow-x-hidden">
      
      {/* Background radial gradient overlay from Professional Polish design */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#3f3f46,transparent)] opacity-40 pointer-events-none" />

      {/* Sticky Premium Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Layout */}
      <main>
        
        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. About Me */}
        <AboutSection />

        {/* 3. Technical Skills */}
        <SkillsSection />

        {/* 6. Featured Project Spotlight */}
        <FeaturedProject />

        {/* 5. Complete Projects Grid & Case Study Explorer */}
        <ProjectsSection />

        {/* 4. Timeline Experience */}
        <ExperienceSection />

        {/* 7. Education & 8. Certifications */}
        <EducationSection />

        {/* 11. Development Process Workflow */}
        <DevProcessSection />

        {/* 13. Why Hire Me? Value Proposition */}
        <WhyHireSection />

        {/* 12. Consulting Services */}
        <ServicesSection />

        {/* 14. References & Testimonials */}
        <TestimonialsSection />

        {/* 15. Contact Form Coordinates */}
        <ContactSection />

      </main>

      {/* 16. Simple Elegant Footer */}
      <Footer />

    </div>
  );
}


import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WhyOseCommerceSection } from './components/WhyOseCommerceSection';
import { CoreFeaturesSection } from './components/CoreFeaturesSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { UseCasesSection } from './components/UseCasesSection';
import { SuccessStoriesSection } from './components/SuccessStoriesSection';
import { TechnologySection } from './components/TechnologySection';
import { PricingSection } from './components/PricingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const sectionsRef = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.classList.remove('invisible');
          }
        });
      },
      {
        threshold: 0.1,
      }
    );

    sectionsRef.current.forEach((section) => {
      if (section) {
        observer.observe(section);
      }
    });

    return () => {
      sectionsRef.current.forEach((section) => {
        if (section) {
          observer.unobserve(section);
        }
      });
    };
  }, []);

  const addToRefs = (el: HTMLElement | null) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };

  return (
    <div className="bg-gray-50 text-gray-800 font-sans">
      <Header />
      <main>
        <HeroSection />
        <div ref={addToRefs} className="invisible transition-opacity duration-1000 opacity-0 transform translate-y-5" id="why">
          <WhyOseCommerceSection />
        </div>
        <div ref={addToRefs} className="invisible transition-opacity duration-1000 opacity-0 transform translate-y-5" id="features">
          <CoreFeaturesSection />
        </div>
        <div ref={addToRefs} className="invisible transition-opacity duration-1000 opacity-0 transform translate-y-5" id="architecture">
          <ArchitectureSection />
        </div>
        <div ref={addToRefs} className="invisible transition-opacity duration-1000 opacity-0 transform translate-y-5" id="use-cases">
          <UseCasesSection />
        </div>
        <div ref={addToRefs} className="invisible transition-opacity duration-1000 opacity-0 transform translate-y-5" id="success">
          <SuccessStoriesSection />
        </div>
        <div ref={addToRefs} className="invisible transition-opacity duration-1000 opacity-0 transform translate-y-5" id="technology">
          <TechnologySection />
        </div>
        <div ref={addToRefs} className="invisible transition-opacity duration-1000 opacity-0 transform translate-y-5" id="pricing">
          <PricingSection />
        </div>
        <div ref={addToRefs} className="invisible transition-opacity duration-1000 opacity-0 transform translate-y-5" id="contact">
          <ContactSection />
        </div>
      </main>
      <Footer />
      <style>{`
        .visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
};

export default App;

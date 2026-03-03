'use client';

import { useState } from 'react';

// Import all section components
import Navigation from '../sections/Navigation';
import HeroSection from '../sections/HeroSection';
import CompletedEventSection from '../sections/CompletedEventSection';
import AboutSection from '../sections/AboutSection';
import ServicesSection from '../sections/ServicesSection';
import GallerySection from '../sections/GallerySection';
import TestimonialsSection from '../sections/TestimonialsSection';
import ContactSection from '../sections/ContactSection';
import Footer from '../sections/Footer';
import VideoModal from '../sections/VideoModal';

export default function Home() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const handleVideoSelect = (video: string) => {
    setSelectedVideo(video);
  };

  const handleCloseModal = () => {
    setSelectedVideo(null);
  };

  return (
    <div className='min-h-screen bg-black text-white overflow-x-hidden'>
      <Navigation />
      <HeroSection />
      <CompletedEventSection />
      <AboutSection />
      <ServicesSection />
      <TestimonialsSection />
      <GallerySection onVideoSelect={handleVideoSelect} />
      <ContactSection />
      <Footer />
      <VideoModal selectedVideo={selectedVideo} onClose={handleCloseModal} />
    </div>
  );
}

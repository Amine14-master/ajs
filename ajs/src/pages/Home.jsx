import React, { Suspense, lazy } from 'react';
import Hero from '../sections/Hero';
import About from '../sections/About';
import FeaturesGlobal from '../sections/FeaturesGlobal';
import Patronage from '../sections/Patronage';
import Countdown from '../sections/Countdown';
import Programme from '../sections/Programme';
import AgendaPreview from '../sections/AgendaPreview';
import StatsSection from '../sections/StatsSection';
import ScrollReveal from '../components/ScrollReveal';

import AlgerBanner from '../sections/AlgerBanner';

// Lazy load below-the-fold components
const Showcase = lazy(() => import('../sections/Showcase'));
const Gallery3D = lazy(() => import('../sections/Gallery3D'));
const ConnectBlocks = lazy(() => import('../sections/ConnectBlocks'));
const Exhibitors = lazy(() => import('../sections/Exhibitors'));
const Sponsors = lazy(() => import('../sections/Sponsors'));
const Testimonials = lazy(() => import('../sections/Testimonials'));
const PressReviews = lazy(() => import('../sections/PressReviews'));
const FAQ = lazy(() => import('../sections/FAQ'));
const Contact = lazy(() => import('../sections/Contact'));
const Map = lazy(() => import('../sections/MapSection'));

export default function Home() {
  return (
    <>
      <Hero />
      <AlgerBanner />
      
      {/* Features slides in from left */}
      <ScrollReveal direction="left" distance={60} duration={0.9}>
        <FeaturesGlobal />
      </ScrollReveal>
      
      <div className="section-divider" />
      
      {/* About zooms in with blur */}
      <ScrollReveal direction="zoom" blur duration={1}>
        <About />
      </ScrollReveal>
      
      {/* Agenda Preview slides up */}
      <ScrollReveal direction="up" distance={50} duration={0.9}>
        <AgendaPreview />
      </ScrollReveal>

      {/* Stats Section */}
      <ScrollReveal direction="up" distance={40} duration={0.9}>
        <StatsSection />
      </ScrollReveal>

      <div className="section-divider" />
      
      {/* Patronage slides from right */}
      <ScrollReveal direction="right" distance={60} duration={0.8}>
        <Patronage />
      </ScrollReveal>
      
      {/* Countdown rises up */}
      <ScrollReveal direction="up" distance={40} duration={0.9}>
        <Countdown />
      </ScrollReveal>
      
      <div className="section-divider" />
      
      {/* Programme slides from left */}
      <ScrollReveal direction="left" distance={50} duration={0.8}>
        <Programme />
      </ScrollReveal>
      
      <Suspense fallback={<div className="min-h-[200vh] py-32 flex justify-center items-start text-text-muted"><div className="animate-pulse">Loading content...</div></div>}>
        {/* Showcase fades in with blur */}
        <ScrollReveal direction="fade" blur duration={1}>
          <Showcase />
        </ScrollReveal>
        
        <div className="section-divider" />
        
        {/* 3D Interactive Gallery */}
        <ScrollReveal direction="fade" duration={0.9}>
          <Gallery3D />
        </ScrollReveal>
        
        {/* ConnectBlocks - has internal GSAP animations */}
        <ScrollReveal direction="up" distance={25} duration={0.7}>
          <ConnectBlocks />
        </ScrollReveal>
        
        <div className="section-divider" />
        
        {/* Exhibitors slides from right */}
        <ScrollReveal direction="right" distance={60} duration={0.9}>
          <Exhibitors limit={5} />
        </ScrollReveal>
        
        <div className="section-divider" />
        
        {/* Sponsors slides from left */}
        <ScrollReveal direction="left" distance={60} duration={0.9}>
          <Sponsors limit={5} />
        </ScrollReveal>
        
        <div className="section-divider" />
        
        {/* Testimonials zoom in */}
        <ScrollReveal direction="zoom" blur duration={1}>
          <Testimonials />
        </ScrollReveal>
        
        <div className="section-divider" />
        
        {/* Press comes from right */}
        <ScrollReveal direction="right" distance={50} duration={0.8}>
          <PressReviews />
        </ScrollReveal>
        
        <div className="section-divider" />
        
        {/* FAQ drops from top */}
        <ScrollReveal direction="down" distance={40} duration={0.8}>
          <FAQ />
        </ScrollReveal>
        
        <div className="section-divider" />
        
        {/* Contact rises up */}
        <ScrollReveal direction="up" distance={50} duration={0.9} blur>
          <Contact />
        </ScrollReveal>
        
        {/* Map fades in */}
        <ScrollReveal direction="fade" duration={1}>
          <Map />
        </ScrollReveal>
      </Suspense>
    </>
  );
}

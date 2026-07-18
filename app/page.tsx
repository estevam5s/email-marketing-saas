'use client';

import Navbar from '@/components/Navbar';
import AnimatedBackground from '@/components/AnimatedBackground';
import Hero from '@/components/Hero';
import LogoStrip from '@/components/LogoStrip';
import Stats from '@/components/Stats';
import Problem from '@/components/Problem';
import Solution from '@/components/Solution';
import FeatureGrid from '@/components/FeatureGrid';
import AutomationSection from '@/components/AutomationSection';
import SegmentationSection from '@/components/SegmentationSection';
import EmailEditorPreview from '@/components/EmailEditorPreview';
import TemplateGallery from '@/components/TemplateGallery';
import AISection from '@/components/AISection';
import AnalyticsSection from '@/components/AnalyticsSection';
import Integrations from '@/components/Integrations';
import APISection from '@/components/APISection';
import SecuritySection from '@/components/SecuritySection';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';

export default function Home() {
  return (
    <>
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <ScrollReveal>
          <LogoStrip />
          <Stats />
          <Problem />
          <Solution />
          <FeatureGrid />
          <AutomationSection />
          <SegmentationSection />
          <EmailEditorPreview />
          <TemplateGallery />
          <AISection />
          <AnalyticsSection />
          <Integrations />
          <APISection />
          <SecuritySection />
          <Testimonials />
          <FAQ />
          <CTA />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}

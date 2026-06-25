import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/342e719f-1be7-40cf-b757-75ef22d69139/hero-food-8f794fca-1781202075058.webp"
          alt="Exquisite dining experience"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto space-y-6"
        >
          <span className="inline-block text-primary font-bold tracking-widest uppercase text-sm mb-2">
            Welcome to Captain Cook
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight">
            Where Every Flavor Tells a <span className="text-primary italic">Story</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl mx-auto">
            Experience culinary excellence with our curated menu of modern flavors and traditional techniques. Join us for an unforgettable dining journey.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="h-14 px-8 text-base font-bold rounded-full" asChild>
              <a href="#reservations">Book a Table</a>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-base font-bold rounded-full bg-white/10 text-white border-white/30 hover:bg-white hover:text-foreground transition-all" asChild>
              <a href="#menu" className="flex items-center gap-2">
                View Menu <ChevronRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;

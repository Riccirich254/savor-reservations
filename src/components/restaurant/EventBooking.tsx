import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PartyPopper, CalendarDays, Mic2, Star } from 'lucide-react';
import { toast } from 'sonner';

const EventBooking = () => {
  const handleInquiry = () => {
    toast.success('Inquiry Received!', {
      description: "Our events coordinator will contact you within 24 hours to discuss your event details.",
    });
  };

  const eventTypes = [
    {
      title: 'Private Dining',
      description: 'Exclusive space for intimate gatherings, business meetings, or family celebrations with a custom menu.',
      icon: Star,
      capacity: 'Up to 20 guests',
    },
    {
      title: 'Corporate Events',
      description: 'Impress your clients or reward your team with an exceptional culinary experience in a professional setting.',
      icon: CalendarDays,
      capacity: 'Up to 50 guests',
    },
    {
      title: 'Wedding Receptions',
      description: 'Celebrate your special day with elegant decor, fine wine, and a menu designed to delight your guests.',
      icon: PartyPopper,
      capacity: 'Up to 100 guests',
    },
  ];

  return (
    <section id="events" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <span className="text-primary font-bold tracking-widest uppercase text-sm">Private Functions</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mt-2 leading-tight">Host Your Next Event with Captain Cook</h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              From intimate dinner parties to large corporate gatherings, our versatile spaces and dedicated team ensure your event is nothing short of perfect.
            </p>
            
            <div className="mt-10 space-y-6">
              {eventTypes.map((type, index) => (
                <div key={index} className="flex gap-4 p-4 rounded-2xl hover:bg-secondary/50 transition-colors group">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                    <type.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-serif">{type.title}</h4>
                    <p className="text-muted-foreground text-sm mt-1">{type.description}</p>
                    <span className="inline-block mt-2 text-xs font-bold text-primary bg-primary/5 px-2 py-1 rounded">
                      {type.capacity}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <Button onClick={handleInquiry} size="lg" className="mt-10 h-14 px-10 rounded-full font-bold">
              Inquire About Events
            </Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
              <img
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/342e719f-1be7-40cf-b757-75ef22d69139/event-booking-5eb40fa5-1781202075056.webp"
                alt="Event celebration"
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent rounded-full -z-0 opacity-20 blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-primary rounded-full -z-0 opacity-10 blur-3xl" />
            
            <div className="absolute -bottom-6 -right-6 z-20 bg-background p-6 rounded-2xl shadow-xl max-w-[200px] border border-border">
              <div className="flex gap-1 text-accent mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-sm font-medium italic">
                "The most incredible venue for our company gala. The food was spectacular!"
              </p>
              <p className="text-xs font-bold mt-2">— Sarah Jenkins</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EventBooking;

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const reviews = [
  {
    name: 'Alexandra Smith',
    role: 'Food Critic',
    text: 'An absolute gem. The attention to detail in every dish is remarkable. The atmosphere is warm, inviting, and perfectly complements the exquisite menu.',
    rating: 5,
    avatar: 'AS',
  },
  {
    name: 'Michael Chen',
    role: 'Local Resident',
    text: "Captain Cook has become our favorite Friday night spot. The staff treat you like family and the Filet Mignon is easily the best in the city.",
    rating: 5,
    avatar: 'MC',
  },
  {
    name: 'Sarah Williams',
    role: 'Travel Blogger',
    text: "The Mediterranean Hummus was a revelation. I've traveled the world and this is authentic, fresh, and beautifully presented.",
    rating: 5,
    avatar: 'SW',
  },
];

const Reviews = () => {
  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Background decoration */}
      <Quote className="absolute top-10 right-10 h-64 w-64 text-primary/5 -rotate-12" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Testimonials</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mt-2">What Our Guests Say</h2>
          <div className="h-1 w-20 bg-primary mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow border border-border/50"
            >
              <div className="flex gap-1 text-accent mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              
              <p className="text-muted-foreground italic leading-relaxed mb-8">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12 border-2 border-primary/20">
                  <AvatarFallback className="bg-primary/10 text-primary font-bold">
                    {review.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-bold text-foreground">{review.name}</h4>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">
            Trusted by over <span className="text-primary font-bold">5,000+</span> happy diners every month.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Reviews;

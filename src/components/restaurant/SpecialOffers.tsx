import React from 'react';
import { motion } from 'framer-motion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const offers = [
  {
    title: 'Fresh Mediterranean Feast',
    description: 'Enjoy 20% off our seasonal salad selections every Tuesday and Wednesday lunch.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/342e719f-1be7-40cf-b757-75ef22d69139/special-offer-1-bd5f1004-1781202075058.webp',
    tag: 'Lunch Special',
    cta: 'View Menu',
  },
  {
    title: "Chef's Signature Pasta Night",
    description: 'A complimentary glass of house wine with any signature pasta dish every Thursday.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/342e719f-1be7-40cf-b757-75ef22d69139/special-offer-2-42da9fb3-1781202075056.webp',
    tag: 'Dinner Event',
    cta: 'Book Now',
  },
  {
    title: 'Sweet Sunday Indulgence',
    description: 'Buy one dessert, get the second one at half price. Perfect for sharing.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/342e719f-1be7-40cf-b757-75ef22d69139/special-offer-3-bdac952a-1781202075056.webp',
    tag: 'Sweet Treat',
    cta: 'Reserve Table',
  },
];

const SpecialOffers = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Exclusive Deals</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mt-2">Current Special Offers</h2>
          <div className="h-1 w-20 bg-primary mx-auto mt-4" />
        </div>

        <div className="relative max-w-5xl mx-auto px-12">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {offers.map((offer, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="p-1"
                  >
                    <Card className="overflow-hidden border-none shadow-lg">
                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={offer.image}
                          alt={offer.title}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                        />
                        <Badge className="absolute top-4 left-4 bg-primary hover:bg-primary/90">
                          {offer.tag}
                        </Badge>
                      </div>
                      <CardContent className="p-8 space-y-4 bg-background">
                        <h3 className="text-xl font-bold font-serif">{offer.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {offer.description}
                        </p>
                        <Button variant="link" className="p-0 h-auto text-primary font-bold hover:no-underline flex items-center gap-1">
                          {offer.cta} <span className="text-lg">→</span>
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-4 bg-background border-border text-foreground hover:bg-primary hover:text-primary-foreground" />
            <CarouselNext className="-right-4 bg-background border-border text-foreground hover:bg-primary hover:text-primary-foreground" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;

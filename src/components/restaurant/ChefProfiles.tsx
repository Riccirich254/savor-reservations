import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

const chefs = [
  {
    name: 'Marco Rossi',
    role: 'Executive Chef',
    bio: 'With over 20 years of experience in Michelin-starred kitchens across Europe, Chef Marco brings a refined touch to traditional flavors.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/342e719f-1be7-40cf-b757-75ef22d69139/chef-1-3aa52767-1781202075055.webp',
  },
  {
    name: 'Elena Vance',
    role: 'Head Pastry Chef',
    bio: "Elena's creations are where art meets flavor. Her desserts are renowned for their delicate balance and innovative presentation.",
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/342e719f-1be7-40cf-b757-75ef22d69139/chef-2-a303fc5a-1781202075056.webp',
  },
];

const ChefProfiles = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-widest uppercase text-sm">The Artisans</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mt-2">Meet Our Culinary Team</h2>
            <p className="mt-6 text-muted-foreground text-lg">
              Our kitchen is led by a group of passionate individuals who believe that great food starts with respect for the ingredients and dedication to the craft.
            </p>
          </div>
          <div className="h-1 w-20 bg-primary mb-4 hidden md:block" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {chefs.map((chef, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-3xl shadow-xl">
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-primary font-bold text-xs uppercase tracking-widest">{chef.role}</span>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mt-1">{chef.name}</h3>
                  <p className="text-white/80 text-sm mt-3 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {chef.bio}
                  </p>
                  
                  <div className="flex gap-4 mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    <a href="#" className="text-white hover:text-primary transition-colors">
                      <Instagram className="h-5 w-5" />
                    </a>
                    <a href="#" className="text-white hover:text-primary transition-colors">
                      <Twitter className="h-5 w-5" />
                    </a>
                    <a href="#" className="text-white hover:text-primary transition-colors">
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChefProfiles;

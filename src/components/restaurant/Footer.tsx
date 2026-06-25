import React from 'react';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 relative overflow-hidden rounded-full border border-primary/20">
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/342e719f-1be7-40cf-b757-75ef22d69139/captain-cook-logo-2eeb7fea-1782326055316.webp" 
                  alt="Captain Cook Logo"
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="text-2xl font-serif font-bold">CAPTAIN COOK</span>
            </div>
            <p className="text-background/70 leading-relaxed">
              Experience the finest culinary journey with our handcrafted dishes, locally sourced ingredients, and a passion for exceptional dining.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-2 text-background/70">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-primary transition-colors">Our Menu</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#reservations" className="hover:text-primary transition-colors">Reservations</a></li>
              <li><a href="#events" className="hover:text-primary transition-colors">Events & Catering</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold uppercase tracking-widest">Contact Us</h4>
            <ul className="space-y-4 text-background/70">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>123 Culinary Ave, Foodie District, Gourmet City, GC 54321</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>hello@captaincook.com</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold uppercase tracking-widest">Opening Hours</h4>
            <ul className="space-y-2 text-background/70">
              <li className="flex justify-between">
                <span>Mon - Thu</span>
                <span>11:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Fri - Sat</span>
                <span>11:00 AM - 11:30 PM</span>
              </li>
              <li className="flex justify-between font-semibold text-primary">
                <span>Sunday</span>
                <span>10:00 AM - 9:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-background/10 text-center text-background/50 text-sm">
          <p>© {new Date().getFullYear()} Captain Cook Restaurant Group. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

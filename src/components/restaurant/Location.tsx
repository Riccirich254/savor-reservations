import React from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Location = () => {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Info Side */}
          <div className="space-y-12">
            <div>
              <span className="text-primary font-bold tracking-widest uppercase text-sm">Find Us</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold mt-2">Location & Hours</h2>
              <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
                Nestled in the heart of the city, Captain Cook offers a serene escape with world-class dining. We're easily accessible by public transport and have valet parking available.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <MapPin className="h-6 w-6" />
                  <h4 className="text-xl font-bold font-serif text-foreground">Our Address</h4>
                </div>
                <p className="text-muted-foreground pl-9">
                  123 Culinary Ave, Foodie District<br />
                  Gourmet City, GC 54321
                </p>
                <Button variant="link" className="pl-9 h-auto p-0 text-primary font-bold flex items-center gap-2">
                  Get Directions <ExternalLink className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <Phone className="h-6 w-6" />
                  <h4 className="text-xl font-bold font-serif text-foreground">Contact Info</h4>
                </div>
                <div className="text-muted-foreground pl-9 space-y-1">
                  <p>Reservation: +1 (555) 123-4567</p>
                  <p>Events: +1 (555) 987-6543</p>
                  <p>Email: hello@captaincook.com</p>
                </div>
              </div>
            </div>

            <div className="bg-secondary/50 p-8 rounded-3xl border border-border">
              <div className="flex items-center gap-3 text-primary mb-6">
                <Clock className="h-6 w-6" />
                <h4 className="text-xl font-bold font-serif text-foreground">Opening Hours</h4>
              </div>
              <ul className="space-y-3">
                <li className="flex justify-between items-center border-b border-border/50 pb-2">
                  <span className="font-medium">Monday - Thursday</span>
                  <span className="text-muted-foreground">11:00 AM - 10:00 PM</span>
                </li>
                <li className="flex justify-between items-center border-b border-border/50 pb-2">
                  <span className="font-medium">Friday - Saturday</span>
                  <span className="text-muted-foreground">11:00 AM - 11:30 PM</span>
                </li>
                <li className="flex justify-between items-center pb-2">
                  <span className="font-medium text-primary">Sunday Brunch</span>
                  <span className="text-muted-foreground">10:00 AM - 9:00 PM</span>
                </li>
              </ul>
              <p className="mt-6 text-xs text-muted-foreground italic text-center">
                * Kitchen closes 30 minutes before closing time.
              </p>
            </div>
          </div>

          {/* Map Side */}
          <div className="h-[500px] lg:h-full min-h-[500px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937618933!2d-73.98731968459434!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480293%3A0x51b0571330a17659!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1625585641234!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              title="Restaurant Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;

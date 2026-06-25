import React, { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Users, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const Reservation = () => {
  const [date, setDate] = useState<Date>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('Reservation Request Sent!', {
        description: `We've received your request for ${date ? format(date, 'PPP') : 'your selected date'}. A confirmation email will be sent shortly.`,
      });
      (e.target as HTMLFormElement).reset();
      setDate(undefined);
    }, 1500);
  };

  return (
    <section id="reservations" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto bg-background rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          {/* Visual Side */}
          <div className="lg:w-1/2 relative min-h-[400px]">
            <img
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/342e719f-1be7-40cf-b757-75ef22d69139/hero-food-8f794fca-1781202075058.webp"
              alt="Dining atmosphere"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center text-white">
              <div className="h-20 w-20 relative overflow-hidden rounded-full border-4 border-white/30 mb-6">
                <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/342e719f-1be7-40cf-b757-75ef22d69139/captain-cook-logo-2eeb7fea-1782326055316.webp" alt="Captain Cook Logo" className="h-full w-full object-cover" />
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 italic">Join Us for Dinner</h2>
              <p className="text-lg text-white/90 max-w-md leading-relaxed">
                Whether it's a romantic evening, a family gathering, or a business meeting, we promise an exceptional dining experience.
              </p>
              <div className="mt-8 space-y-4 text-sm font-medium uppercase tracking-widest">
                <p>Mon - Thu: 11:00 AM - 10:00 PM</p>
                <p>Fri - Sat: 11:00 AM - 11:30 PM</p>
                <p>Sun: 10:00 AM - 9:00 PM</p>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-1/2 p-8 md:p-12">
            <div className="mb-8">
              <span className="text-primary font-bold tracking-widest uppercase text-sm">Table Booking</span>
              <h3 className="text-3xl font-serif font-bold mt-2">Make a Reservation</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 flex flex-col">
                  <Label>Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={`w-full justify-start text-left font-normal h-10 ${!date && 'text-muted-foreground'}`}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, 'PPP') : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                        disabled={(date) => date < new Date() || date < new Date('1900-01-01')}
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>Guests</Label>
                  <Select required>
                    <SelectTrigger className="h-10">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <SelectValue placeholder="How many guests?" />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Person</SelectItem>
                      <SelectItem value="2">2 People</SelectItem>
                      <SelectItem value="3">3 People</SelectItem>
                      <SelectItem value="4">4 People</SelectItem>
                      <SelectItem value="5">5 People</SelectItem>
                      <SelectItem value="6">6+ People</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Time Slot</Label>
                  <Select required>
                    <SelectTrigger className="h-10">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <SelectValue placeholder="Preferred time" />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="17:00">5:00 PM</SelectItem>
                      <SelectItem value="18:00">6:00 PM</SelectItem>
                      <SelectItem value="19:00">7:00 PM</SelectItem>
                      <SelectItem value="20:00">8:00 PM</SelectItem>
                      <SelectItem value="21:00">9:00 PM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Special Requests (Optional)</Label>
                <Input id="notes" placeholder="Birthday, window seat, allergies..." />
              </div>

              <Button type="submit" className="w-full h-12 font-bold text-base" disabled={isSubmitting}>
                {isSubmitting ? 'Requesting...' : 'Confirm Reservation Request'}
              </Button>

              <p className="text-xs text-center text-muted-foreground mt-4 leading-relaxed">
                By submitting this form, you agree to our booking terms. We will contact you via email or phone to confirm your table availability.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;

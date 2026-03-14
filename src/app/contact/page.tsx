"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Linkedin } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="w-full bg-background min-h-screen pb-24">
      <section className="bg-primary text-white py-16 px-4 lg:px-8 border-b border-primary/20">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-gray-300">
            We&apos;re here to help you make the best real estate decisions. Reach out to our team of experts today.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info Side */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-8">Get In Touch</h2>
              <div className="grid gap-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary mb-1">Office Address</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      ADNIF Homes and Investment Limited<br/>
                      Ogba, Lagos State<br/>
                      Nigeria
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary mb-1">Phone Numbers</h3>
                    <p className="text-muted-foreground">+234 (Your Number)</p>
                    <p className="text-muted-foreground">+234 (Secondary Number)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary mb-1">Email Address</h3>
                    <p className="text-muted-foreground">hello@adnifhomes.com</p>
                    <p className="text-muted-foreground">info@adnifhomes.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                    <Clock className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary mb-1">Operating Hours</h3>
                    <p className="text-muted-foreground whitespace-pre-wrap">
                      Mon - Fri: 8:00 AM - 5:00 PM
                      Sat: 10:00 AM - 3:00 PM (Inspections only)
                      Sun: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-lg text-primary mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <Link href="#" className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-colors">
                  <Instagram size={20} />
                </Link>
                <Link href="#" className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-colors">
                  <Facebook size={20} />
                </Link>
                <Link href="#" className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-colors">
                  <Linkedin size={20} />
                </Link>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
            <h2 className="text-2xl font-bold text-primary mb-2">Send us a Message</h2>
            <p className="text-muted-foreground mb-8">We usually respond within 24 hours.</p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" className="h-12 bg-muted/30" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" className="h-12 bg-muted/30" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="john@example.com" className="h-12 bg-muted/30" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="+234..." className="h-12 bg-muted/30" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="How can we help you?" className="h-12 bg-muted/30" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea 
                  id="message" 
                  placeholder="Tell us what you're looking for..." 
                  className="min-h-[150px] bg-muted/30 resize-y"
                />
              </div>

              <Button type="submit" className="w-full h-14 text-lg font-bold bg-accent hover:bg-accent/90 text-white rounded-xl shadow-md hover:shadow-lg transition-all">
                Send Message
              </Button>
            </form>
          </div>
          
        </div>

        {/* Google Map Mock */}
        <div className="mt-20 w-full h-[400px] bg-muted rounded-3xl overflow-hidden relative">
          <div className="absolute inset-0 flex items-center justify-center flex-col text-muted-foreground">
             <MapPin size={48} className="mb-4 opacity-50" />
             <p className="font-semibold text-lg">Google Maps Integration</p>
             <p className="text-sm">Requires API Key to render map of Ogba, Lagos</p>
          </div>
          {/* Placeholder for actual iframe embed */}
          <div className="w-full h-full bg-[#E5E3DF] opacity-50"></div>
        </div>

      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Instagram, Facebook, Linkedin, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="bg-white p-2 rounded inline-block">
              <Image src="/logo.png" alt="ADNIF Homes Logo" width={100} height={40} className="h-10 w-auto" />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mt-4">
              Building wealth through smart real estate investment. We sell, buy, build, and manage properties across Lagos.
            </p>
            <div className="flex space-x-4 pt-4">
              <Link href="#" className="text-gray-300 hover:text-accent transition-colors">
                <Instagram size={20} />
              </Link>
              <Link href="#" className="text-gray-300 hover:text-accent transition-colors">
                <Facebook size={20} />
              </Link>
              <Link href="#" className="text-gray-300 hover:text-accent transition-colors">
                <Linkedin size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-300 hover:text-accent transition-colors text-sm">Home</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-accent transition-colors text-sm">About Us</Link></li>
              <li><Link href="/estates" className="text-gray-300 hover:text-accent transition-colors text-sm">Our Estates</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-accent transition-colors text-sm">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={20} className="text-accent mr-3 mt-1 shrink-0" />
                <span className="text-gray-300 text-sm">Ogba, Lagos, Nigeria</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="text-accent mr-3 shrink-0" />
                <span className="text-gray-300 text-sm">+234 (Your Number)</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="text-accent mr-3 shrink-0" />
                <span className="text-gray-300 text-sm">hello@adnifhomes.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Newsletter</h3>
            <p className="text-gray-300 text-sm mb-4">
              Subscribe to get the latest property updates and investment tips.
            </p>
            <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus-visible:ring-accent"
              />
              <Button type="submit" size="default" className="bg-accent hover:bg-accent/90 text-white w-full rounded-md font-semibold font-sans">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} ADNIF Homes and Investment Limited. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-accent transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

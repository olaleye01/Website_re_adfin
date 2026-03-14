"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShimmerButton } from "@/components/ui/shimmer-button";

export function Hero() {
  return (
    <section className="relative h-[85vh] w-full flex items-center overflow-hidden">
      {/* Background Video/Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80")' }}
      >
        <div className="absolute inset-0 bg-primary/70 mix-blend-multiply" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10 text-white">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-3 py-1 text-sm font-medium backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-accent mr-2 animate-pulse"></span>
            Verified Properties in Lagos
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight">
            Build Wealth Through <span className="text-accent relative inline-block">Smart Real Estate
            <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent/30" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent"/>
            </svg>
            </span> Investment
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 font-medium max-w-2xl leading-relaxed">
            Every title verified. Every plot genuine. No stories. Let us guide you on the smartest path to generational wealth with premium estates across Lagos.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4 relative z-20">
            <ShimmerButton
              href="/estates"
              background="#E85D26"
              className="w-full sm:w-auto shadow-lg shadow-accent/25 hover:scale-105 transition-transform text-lg h-14 px-8"
            >
              <span className="whitespace-pre-wrap text-center text-sm font-semibold leading-none tracking-tight text-white lg:text-lg">
                Explore Properties
              </span>
            </ShimmerButton>
            <Link href="/contact" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-white/30 rounded-full text-lg h-14 px-8 font-semibold backdrop-blur-sm transition-colors"
              >
                Book a Free Consultation
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Optional Stats Banner floating at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/90 to-transparent pt-20 pb-6 hidden md:block z-10 pointer-events-none">
         <div className="container mx-auto px-4 lg:px-8 pointer-events-auto">
            <div className="grid grid-cols-3 gap-8 max-w-3xl border-t border-white/20 pt-6">
               <div className="text-white">
                  <p className="text-4xl font-extrabold mb-1">500<span className="text-accent">+</span></p>
                  <p className="text-sm font-medium text-gray-300">Plots Sold</p>
               </div>
               <div className="text-white">
                  <p className="text-4xl font-extrabold mb-1">12<span className="text-accent">+</span></p>
                  <p className="text-sm font-medium text-gray-300">Premium Estates</p>
               </div>
               <div className="text-white">
                  <p className="text-4xl font-extrabold mb-1">100<span className="text-accent">%</span></p>
                  <p className="text-sm font-medium text-gray-300">Verified Titles</p>
               </div>
            </div>
         </div>
      </div>
    </section>
  );
}

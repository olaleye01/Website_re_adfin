"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, CheckCircle2, ShieldCheck, Map, Maximize, Calendar } from "lucide-react";
import Image from "next/image";

// Mock data fetcher
function getEstateData(id: string) {
  return {
    id,
    name: "The Pinnacle at Highland Park",
    location: "Ibeju-Lekki, Lagos",
    description: "Experience luxury living at The Pinnacle, a premium residential estate located in the fast-growing Ibeju-Lekki axis. Designed for forward-thinking investors and families looking for modern infrastructure and unparalleled security.",
    price: "₦25,000,000",
    images: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"],
    status: "Selling Fast",
    amenities: ["Paved Roads", "Perimeter Fencing", "24/7 Security", "Central Water System", "Recreational Center", "Drainage System"],
    paymentPlan: "Up to 12 months available",
    title: "Certificate of Occupancy (C of O)"
  };
}

export default function EstateDetailPage({ params }: { params: { slug: string } }) {
  const estate = getEstateData(params.slug);

  return (
    <div className="w-full bg-background min-h-screen pb-20">
      {/* Hero Image */}
      <div className="w-full h-[60vh] relative bg-muted">
        <Image 
          src={estate.images[0]} 
          alt={estate.name} 
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 text-white" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12 container mx-auto flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="z-10 relative">
            <div className="inline-flex bg-accent text-white px-4 py-1.5 rounded-full text-sm font-bold mb-4 shadow-sm">
              {estate.status}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-2 drop-shadow-md">{estate.name}</h1>
            <div className="flex items-center text-gray-300 text-lg font-medium">
              <MapPin className="mr-2" size={20} />
              {estate.location}
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-right">
            <p className="text-gray-300 text-sm font-medium mb-1">Starting from</p>
            <p className="text-4xl font-extrabold text-accent">{estate.price}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Overview */}
            <section>
              <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
                <Map className="text-accent" /> Estate Overview
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {estate.description}
              </p>
            </section>

            {/* Quick Facts */}
            <section className="bg-secondary p-8 rounded-2xl grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-1">Title Document</p>
                <p className="font-bold text-primary flex items-center gap-2">
                  <ShieldCheck size={18} className="text-accent"/> {estate.title}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-1">Plot Sizes</p>
                <p className="font-bold text-primary flex items-center gap-2">
                  <Maximize size={18} className="text-accent"/> 300sqm, 500sqm
                </p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-1">Payment Plan</p>
                <p className="font-bold text-primary flex items-center gap-2">
                  <Calendar size={18} className="text-accent"/> {estate.paymentPlan}
                </p>
              </div>
            </section>

            {/* Amenities */}
            <section>
              <h2 className="text-2xl font-bold text-primary mb-6">Estate Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {estate.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-white border p-4 rounded-xl shadow-sm">
                    <CheckCircle2 size={24} className="text-accent/80 shrink-0" />
                    <span className="font-medium text-primary">{amenity}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar / Inquiry Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white border shadow-xl rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-primary mb-2">Interested?</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Fill the form below and our investment advisors will contact you with the full brochure.
              </p>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" className="h-12 bg-muted/50" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="+234..." className="h-12 bg-muted/50" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" className="h-12 bg-muted/50" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="date">Preferred Site Visit Date (Optional)</Label>
                  <Input id="date" type="date" className="h-12 bg-muted/50" />
                </div>
                
                <Button type="submit" className="w-full h-14 text-lg font-bold bg-accent hover:bg-accent/90 text-white mt-4 rounded-xl">
                  Schedule a Site Visit
                </Button>
                
                <p className="text-xs text-center text-muted-foreground mt-4">
                  By submitting this form, you agree to our privacy policy.
                </p>
              </form>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

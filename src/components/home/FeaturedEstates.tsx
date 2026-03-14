"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, CheckCircle2 } from "lucide-react";
import Image from "next/image";

// Placeholder data for MVP
const featuredEstates = [
  {
    id: "1",
    name: "The Pinnacle at Highland Park",
    location: "Ibeju-Lekki, Lagos",
    price: "₦25,000,000",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
    status: "Selling Fast",
    features: ["500 SQM", "C of O", "Gated Estate"]
  },
  {
    id: "2",
    name: "Rosemont Garden City",
    location: "Epe, Lagos",
    price: "₦12,500,000",
    image: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
    status: "New Launch",
    features: ["300 & 500 SQM", "Registered Survey", "Dry Land"]
  },
  {
    id: "3",
    name: "Adnif Premium Villa",
    location: "Lekki Phase 1",
    price: "₦150,000,000",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1175&q=80",
    status: "2 Units Left",
    features: ["4 Bed Semi-Detached", "Governor's Consent", "Smart Home"]
  }
];

export function FeaturedEstates() {
  const router = useRouter();
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Explore Our Premier Estates
            </h2>
            <p className="text-muted-foreground text-lg">
              Curated locations with high appreciation potential. Find your perfect plot or dream home with ADNIF.
            </p>
          </div>
          <Button
            variant="outline"
            className="hidden md:block mt-6 md:mt-0 rounded-full font-semibold border-primary text-primary hover:bg-primary hover:text-white"
            onClick={() => router.push("/estates")}
          >
            View All Properties
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredEstates.map((estate) => (
            <Card key={estate.id} className="overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow duration-300 rounded-2xl group flex flex-col p-0 gap-0 h-full">
              <div className="relative h-64 shrink-0 overflow-hidden bg-muted">
                <Image 
                  src={estate.image} 
                  alt={estate.name} 
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                  {estate.status}
                </div>
              </div>
              <CardContent className="p-6 flex-1 flex flex-col text-left">
                <div className="flex items-center text-muted-foreground mb-3 text-sm font-medium">
                  <MapPin size={16} className="text-accent mr-1" />
                  {estate.location}
                </div>
                <h3 className="text-xl font-bold text-primary mb-2 line-clamp-1">{estate.name}</h3>
                <div className="text-2xl font-extrabold text-primary mb-6">{estate.price}</div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground pb-6 border-b mt-auto">
                  {estate.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <CheckCircle2 size={16} className="text-accent/80" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-6 border-none bg-transparent">
                  <Button 
                    className="w-full rounded-lg bg-primary hover:bg-primary/90 text-white font-medium text-base h-11"
                    onClick={() => router.push(`/estates/${estate.id}`)}
                  >
                    View Details
                  </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="mt-10 text-center md:hidden">
          <Button
            variant="outline"
            className="w-full sm:w-auto rounded-full font-semibold border-primary text-primary hover:bg-primary hover:text-white"
            onClick={() => router.push("/estates")}
          >
            View All Properties
          </Button>
        </div>
      </div>
    </section>
  );
}

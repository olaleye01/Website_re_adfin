import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, CheckCircle2, Search } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const allEstates = [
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
  },
  {
    id: "4",
    name: "Heritage City",
    location: "Ifo, Ogun State",
    price: "₦2,500,000",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
    status: "Selling",
    features: ["600 SQM", "Deed of Assignment", "Perimeter Fencing"]
  },
  {
    id: "5",
    name: "Ocean View Residences",
    location: "Victoria Island",
    price: "₦350,000,000",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
    status: "Off Plan",
    features: ["3 Bed Apartment", "C of O", "Ocean View"]
  },
  {
    id: "6",
    name: "Sunrise Estate",
    location: "Sangotedo, Lekki",
    price: "₦45,000,000",
    image: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
    status: "Sold Out",
    features: ["400 SQM", "Governor's Consent", "Fully Serviced"]
  }
];

export default function EstatesPage() {
  return (
    <div className="w-full bg-background min-h-screen">
      <section className="bg-primary/5 py-16 px-4 lg:px-8 border-b">
        <div className="container mx-auto">
          <div className="max-w-3xl mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Explore Our Estates
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover verified plots and premium homes across Lagos. Filter by location and find the perfect investment for your portfolio.
            </p>
          </div>
          
          {/* Basic Search / Filter UI mock */}
          <div className="bg-white p-4 rounded-xl shadow-sm flex flex-col md:flex-row gap-4 border border-border/50 max-w-4xl">
             <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input placeholder="Search location or estate name..." className="pl-10 h-12 border-none bg-transparent shadow-none focus-visible:ring-0" />
             </div>
             <div className="w-px bg-border hidden md:block"></div>
             <Button className="h-12 px-8 bg-accent text-white hover:bg-accent/90 rounded-lg">
               Search Properties
             </Button>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 lg:px-8">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allEstates.map((estate) => (
              <Card key={estate.id} className="overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow duration-300 rounded-2xl group flex flex-col p-0 gap-0 h-full">
                <div className="relative h-64 shrink-0 overflow-hidden bg-muted">
                  <Image 
                    src={estate.image} 
                    alt={estate.name} 
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className={`absolute top-4 left-4 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold shadow-sm ${estate.status === 'Sold Out' ? 'bg-black/80 text-white' : 'bg-white/95 text-primary'}`}>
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
                      <div key={idx} className="flex items-center gap-1.5 whitespace-nowrap">
                        <CheckCircle2 size={16} className="text-accent/80 shrink-0" />
                        <span className="truncate">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-6 border-none bg-transparent">
                  <Link href={`/estates/${estate.id}`} className="w-full">
                    <Button 
                      variant={estate.status === 'Sold Out' ? "outline" : "default"}
                      className={`w-full rounded-lg h-11 text-base font-medium ${estate.status === 'Sold Out' ? 'text-muted-foreground' : 'bg-primary hover:bg-primary/90 text-white'}`}
                      disabled={estate.status === 'Sold Out'}
                    >
                      {estate.status === 'Sold Out' ? 'Sold Out' : 'View Details'}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

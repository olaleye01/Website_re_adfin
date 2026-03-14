import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Star, Quote } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Tunde Adebayo",
      location: "Lekki, Lagos",
      text: "Buying land through ADNIF was the most transparent real estate transaction I've ever had in Nigeria. Their legal team ensured all documents were verifiable.",
      rating: 5,
    },
    {
      name: "Chika Nwosu",
      location: "Diaspora Investor, UK",
      text: "As someone living abroad, I was skeptical about buying property back home. The ADNIF team gave me virtual tours and handled everything professionally.",
      rating: 5,
    },
    {
      name: "Mr. & Mrs. Olatunji",
      location: "Surulere, Lagos",
      text: "The flexible payment plan for the Rosemont Garden City estate made it possible for our family to finally become landowners. Highly recommended!",
      rating: 5,
    },
    {
      name: "Ibrahim Sani",
      location: "Abuja",
      text: "A truly premium service. No hidden fees, no unnecessary stories. What you see is exactly what you get with ADNIF Homes.",
      rating: 5,
    }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Don&apos;t Just Take Our Word For It
          </h2>
          <p className="text-lg text-muted-foreground">
            Hear from hundreds of satisfied clients who have secured their investment future with us.
          </p>
        </div>

        <div className="max-w-5xl mx-auto px-10">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {testimonials.map((t, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="bg-white border-none shadow-sm h-full rounded-2xl flex flex-col hover:shadow-md transition-shadow">
                      <CardContent className="p-8 flex flex-col flex-1">
                        <Quote className="text-accent/20 w-10 h-10 mb-4" />
                        <div className="flex gap-1 mb-4">
                          {[...Array(t.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                          ))}
                        </div>
                        <p className="text-muted-foreground leading-relaxed italic mb-8 flex-1">
                          &quot;{t.text}&quot;
                        </p>
                        <div className="mt-auto border-t pt-4 flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex flex-shrink-0 items-center justify-center font-bold text-primary">
                            {t.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-sm text-primary">{t.name}</p>
                            <p className="text-xs text-muted-foreground">{t.location}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {/* The Next and Previous buttons are positioned relatively outside the carousel content */}
            <div className="hidden md:block">
              <CarouselPrevious className="bg-white hover:bg-white text-primary hover:text-accent shadow-md border-none h-12 w-12" />
              <CarouselNext className="bg-white hover:bg-white text-primary hover:text-accent shadow-md border-none h-12 w-12" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}

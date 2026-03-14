import { Hero } from "@/components/home/Hero";
import { FeaturedEstates } from "@/components/home/FeaturedEstates";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Testimonials } from "@/components/home/Testimonials";
import { CTABanner } from "@/components/home/CTABanner";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col w-full">
      <Hero />
      <FeaturedEstates />
      <WhyChooseUs />
      <Testimonials />
      <CTABanner />
    </div>
  );
}

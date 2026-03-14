import { ShimmerButton } from "@/components/ui/shimmer-button";

export function CTABanner() {
  return (
    <section className="bg-primary pt-20 pb-20 mt-8 relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-accent to-orange-500 rounded-3xl p-8 md:p-14 text-center shadow-2xl overflow-hidden relative">
          
          <div className="relative z-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Secure Your Investment?
              </h2>
              <p className="text-lg text-primary-foreground/90 max-w-xl mx-auto mb-10">
                Don&apos;t wait to buy real estate, buy real estate and wait. Speak with our experts today to find the perfect property that fits your investment goals.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-20">
              <ShimmerButton 
                href="/contact"
                background="#1B2A5B"
                className="w-full sm:w-auto shadow-lg h-14 px-8"
              >
                <span className="whitespace-pre-wrap text-center text-sm font-bold leading-none tracking-tight text-white lg:text-lg">
                  Talk to Our Team Today
                </span>
              </ShimmerButton>
            </div>
          </div>
          
          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/10 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-black/10 blur-2xl"></div>
        </div>
      </div>
    </section>
  );
}

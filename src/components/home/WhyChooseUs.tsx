import { ShieldCheck, Wallet, HeadphonesIcon, Handshake } from "lucide-react";

export function WhyChooseUs() {
  const features = [
    {
      icon: <ShieldCheck size={32} className="text-accent" />,
      title: "100% Verified Titles",
      description: "Every plot comes with genuine documentation. We do the due diligence so you can invest with zero anxiety."
    },
    {
      icon: <Wallet size={32} className="text-accent" />,
      title: "Flexible Payments",
      description: "Generational wealth should be accessible. Enjoy spread payments that align with your financial goals."
    },
    {
      icon: <Handshake className="text-accent" size={32} />,
      title: "End-to-End Service",
      description: "We don&apos;t just sell you land and disappear. From documentation to development, we are your long-term real estate partners."
    },
    {
      icon: <HeadphonesIcon size={32} className="text-accent" />,
      title: "Dedicated Support",
      description: "From site inspection to final documentation, our team is with you at every step of your home ownership journey."
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-secondary opacity-50 blur-3xl" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Why Choose ADNIF Homes
          </h2>
          <p className="text-lg text-muted-foreground">
            We don&apos;t just sell land; we build pathways to secure, high-yield investments. Here is why hundreds of clients trust us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:border-accent/20 transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                {/* Clone the icon to change its color on hover if needed, or rely on CSS cascade */}
                <div className="group-hover:text-white group-hover:[&>svg]:text-white transition-colors">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

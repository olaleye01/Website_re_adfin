import { Building2, Target, Eye, Users, ShieldCheck } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  const team = [
    {
      name: "Adedayo A. Anifowose",
      role: "Co-Founder",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    },
    {
      name: "Chukwudi Nnamdi",
      role: "Legal & Admin Manager",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    },
    {
      name: "Aisha Bello",
      role: "Head of Sales",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-primary text-white py-24 px-4 lg:px-8">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Building the Future of Nigerian Real Estate
          </h1>
          <p className="text-lg md:text-xl text-gray-300">
            ADNIF Homes and Investment Limited is a premier real estate firm based in Ogba, Lagos. We are dedicated to providing accessible, secure, and highly profitable real estate solutions across Nigeria.
          </p>
        </div>
      </section>

      {/* Our Story & Mission */}
      <section className="py-20 bg-background px-4 lg:px-8">
        <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-primary">Our Story</h2>
            <div className="w-20 h-1 bg-accent rounded-full"></div>
            <p className="text-muted-foreground leading-relaxed text-lg">
              What started as a vision to simplify land ownership in Lagos has grown into a trusted real estate enterprise. We recognized the anxiety many face when buying property in Nigeria—issues with titles, hidden fees, and land grabbers (&quot;omo onile&quot;). 
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              ADNIF Homes was built to solve these problems. We acquire strategically located parcels of land, process the required government documentation, provide basic infrastructure, and offer them to wise investors at competitive prices.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-secondary p-8 rounded-2xl">
              <Target className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">Our Mission</h3>
              <p className="text-sm text-muted-foreground">
                To democratize wealth creation by providing secure, verified, and affordable real estate investments for Nigerians everywhere.
              </p>
            </div>
            <div className="bg-secondary p-8 rounded-2xl relative sm:top-10">
              <Eye className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">Our Vision</h3>
              <p className="text-sm text-muted-foreground">
                To be the most trusted real estate brand in Africa, recognized for transparency, innovation, and client success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-muted/30 px-4 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary">Our Core Values</h2>
            <div className="w-20 h-1 bg-accent rounded-full mx-auto mt-4"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
              <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Integrity</h3>
              <p className="text-muted-foreground">We deliver exactly what we promise. No hidden clauses, no surprise fees.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
              <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Building2 size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Excellence</h3>
              <p className="text-muted-foreground">High standards in our estate developments, documentation, and customer service.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
              <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Client-Centricity</h3>
              <p className="text-muted-foreground">Your financial growth and peace of mind are the metrics by which we measure our success.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white px-4 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary">Meet The Leadership</h2>
            <p className="text-muted-foreground mt-4 text-lg">The minds behind ADNIF&apos;s continued success.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {team.map((member, i) => (
              <div key={i} className="group">
                <div className="overflow-hidden rounded-2xl mb-6 bg-muted h-80 relative">
                  <Image 
                    src={member.image} 
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-primary">{member.name}</h3>
                <p className="text-accent font-semibold">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

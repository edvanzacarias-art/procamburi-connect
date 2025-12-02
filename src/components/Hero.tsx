import { ArrowRight, Phone, Wifi, Shield, Satellite } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center bg-hero-gradient overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-tech rounded-full blur-3xl" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Floating Icons */}
      <div className="absolute top-1/4 left-[10%] animate-float opacity-20">
        <Wifi className="w-16 h-16 text-secondary" />
      </div>
      <div className="absolute top-1/3 right-[15%] animate-float opacity-20" style={{ animationDelay: "1s" }}>
        <Shield className="w-20 h-20 text-tech" />
      </div>
      <div className="absolute bottom-1/4 left-[20%] animate-float opacity-20" style={{ animationDelay: "2s" }}>
        <Satellite className="w-14 h-14 text-secondary" />
      </div>

      <div className="container mx-auto relative z-10 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="text-primary-foreground/90 text-sm font-medium">
              Instalador Oficial Starlink
            </span>
          </div>

          {/* Main Title */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-slide-up">
            Soluções Integradas em{" "}
            <span className="text-secondary">Telecom</span> e{" "}
            <span className="text-tech-light">Segurança</span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-3xl mx-auto leading-relaxed animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            Projetamos, instalamos e oferecemos suporte completo para redes de
            computadores, CFTV, controle de acesso e conectividade com{" "}
            <strong className="text-primary-foreground">Starlink</strong>,{" "}
            <strong className="text-primary-foreground">Ubiquiti</strong>,{" "}
            <strong className="text-primary-foreground">Intelbras</strong> e outras
            líderes do mercado.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up"
            style={{ animationDelay: "0.4s" }}
          >
            <Button
              asChild
              size="lg"
              className="bg-secondary hover:bg-tech text-secondary-foreground font-semibold px-8 py-6 text-lg group"
            >
              <a href="#servicos">
                Nossos Serviços
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-accent hover:bg-whatsapp-hover text-accent-foreground border-0 font-semibold px-8 py-6 text-lg"
            >
              <a
                href="https://wa.me/5512988498699"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Phone className="mr-2 w-5 h-5" />
                (12) 98849-8699
              </a>
            </Button>
          </div>

          {/* Trust Badges */}
          <div
            className="mt-16 flex flex-wrap items-center justify-center gap-8 animate-fade-in"
            style={{ animationDelay: "0.6s" }}
          >
            <div className="flex items-center gap-2 text-primary-foreground/60">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <span className="text-sm">Técnicos Certificados</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/60">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                <Wifi className="w-5 h-5" />
              </div>
              <span className="text-sm">+500 Projetos</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/60">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                <Satellite className="w-5 h-5" />
              </div>
              <span className="text-sm">Vale do Paraíba</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;

import { Network, Camera, Lock, Satellite, Zap, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Network,
    title: "Redes de Computadores e Wi-Fi",
    description:
      "Cabeamento estruturado, switches gerenciáveis, roteadores e Wi-Fi corporativo de alta performance para sua empresa.",
    features: ["Cabeamento Cat5e/Cat6", "Wi-Fi Mesh", "Switches Gerenciáveis"],
  },
  {
    icon: Camera,
    title: "CFTV e Vigilância Eletrônica",
    description:
      "Instalação profissional de câmeras Intelbras e Hikvision, DVR/NVR com monitoramento remoto 24 horas.",
    features: ["Câmeras IP/Analógicas", "DVR/NVR", "Acesso Remoto"],
  },
  {
    icon: Lock,
    title: "Controle de Acesso",
    description:
      "Sistemas completos com Control ID e Intelbras para fechaduras eletrônicas, catracas e biometria.",
    features: ["Biometria", "Cartão RFID", "Fechaduras Digitais"],
  },
  {
    icon: Satellite,
    title: "Conectividade Starlink",
    description:
      "Instalação Oficial Starlink residencial e business. Rádios Ubiquiti e MikroTik para links ponto-a-ponto.",
    features: ["Starlink Oficial", "Links Dedicados", "Rádios Ubiquiti"],
  },
  {
    icon: Zap,
    title: "Infraestrutura e Energia",
    description:
      "Organização de racks, instalação de nobreaks (UPS) e soluções para garantir estabilidade energética.",
    features: ["Racks 19\"", "Nobreaks", "Estabilizadores"],
  },
];

const Services = () => {
  return (
    <section id="servicos" className="py-24 bg-background">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
            Nossos Serviços
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
            Nossas Soluções Especializadas
          </h2>
          <p className="text-muted-foreground text-lg">
            A ProCamburi Telecom e Serviços oferece um portfólio completo de
            instalações e manutenções técnicas para seu negócio ou residência.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="group bg-card border-border hover:border-secondary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-tech-gradient flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7 text-primary-foreground" />
                </div>

                {/* Title */}
                <h3 className="font-display text-xl font-bold text-foreground mb-3 group-hover:text-secondary transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <a
                  href="#contato"
                  className="inline-flex items-center text-secondary font-semibold text-sm group/link"
                >
                  Solicitar Orçamento
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

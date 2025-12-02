import { CheckCircle2, Phone, Users, Award, Clock, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";

const differentials = [
  {
    icon: Users,
    title: "Atendimento Personalizado",
    description: "Cada projeto é único. Entendemos suas necessidades específicas.",
  },
  {
    icon: Award,
    title: "Técnicos Certificados",
    description: "Profissionais treinados pelas principais marcas do mercado.",
  },
  {
    icon: CheckCircle2,
    title: "Garantia nos Serviços",
    description: "Todos os nossos serviços possuem garantia de qualidade.",
  },
  {
    icon: Clock,
    title: "Agilidade no Suporte",
    description: "Atendimento rápido para manter sua operação funcionando.",
  },
  {
    icon: Wrench,
    title: "Soluções Sob Medida",
    description: "Projetos dimensionados para a real necessidade do cliente.",
  },
];

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-background">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
              Sobre Nós
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              A ProCamburi Telecom e Serviços
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Há anos atuando no mercado do Vale do Paraíba, a ProCamburi se
              consolidou como referência em soluções técnicas de
              telecomunicações e segurança eletrônica. Nossa missão é conectar
              pessoas e proteger patrimônios através de tecnologia de ponta e
              atendimento humanizado.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Contamos com uma equipe de profissionais especializados,
              constantemente atualizados nas últimas tecnologias do mercado,
              garantindo instalações de alta qualidade e suporte técnico
              eficiente.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-whatsapp-hover text-accent-foreground font-semibold px-8"
              >
                <a
                  href="https://wa.me/5512988498699"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Phone className="mr-2 w-5 h-5" />
                  Falar com Especialista
                </a>
              </Button>
              <div className="text-muted-foreground">
                <span className="block text-sm">Ligue agora:</span>
                <span className="font-semibold text-foreground">(12) 98849-8699</span>
              </div>
            </div>
          </div>

          {/* Right Content - Differentials */}
          <div className="space-y-4">
            {differentials.map((item, index) => (
              <div
                key={item.title}
                className="flex items-start gap-4 p-6 bg-card rounded-2xl border border-border hover:border-secondary/50 hover:shadow-md transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-tech-gradient flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

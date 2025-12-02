import { useState } from "react";
import { Network, Camera, Lock, Satellite } from "lucide-react";

const categories = [
  { id: "all", label: "Todos", icon: null },
  { id: "redes", label: "Redes", icon: Network },
  { id: "cftv", label: "CFTV", icon: Camera },
  { id: "acesso", label: "Controle de Acesso", icon: Lock },
  { id: "starlink", label: "Starlink", icon: Satellite },
];

const projects = [
  {
    id: 1,
    category: "redes",
    title: "Rede Corporativa - Empresa de Logística",
    description: "Infraestrutura completa com 48 pontos de rede e Wi-Fi mesh",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    category: "cftv",
    title: "Sistema CFTV - Condomínio Residencial",
    description: "32 câmeras IP com monitoramento remoto 24h",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    category: "starlink",
    title: "Instalação Starlink - Fazenda Rural",
    description: "Conectividade de alta velocidade em área sem cobertura",
    image: "https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=600&h=400&fit=crop",
  },
  {
    id: 4,
    category: "acesso",
    title: "Controle de Acesso - Escritório Comercial",
    description: "Sistema biométrico com catracas e fechaduras digitais",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
  },
  {
    id: 5,
    category: "redes",
    title: "Data Center - Empresa de Tecnologia",
    description: "Rack organizado com redundância e nobreak",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
  },
  {
    id: 6,
    category: "cftv",
    title: "Vigilância Industrial - Fábrica",
    description: "Sistema completo com câmeras térmicas e analíticos",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=600&h=400&fit=crop",
  },
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projetos" className="py-24 bg-muted">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
            Portfólio
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
            Projetos Realizados
          </h2>
          <p className="text-muted-foreground text-lg">
            Confira alguns de nossos trabalhos em empresas e residências da
            região do Vale do Paraíba.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 flex items-center gap-2 ${
                activeCategory === cat.id
                  ? "bg-secondary text-secondary-foreground shadow-md"
                  : "bg-card text-muted-foreground hover:bg-card hover:text-foreground border border-border"
              }`}
            >
              {cat.icon && <cat.icon className="w-4 h-4" />}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-secondary/50 hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary text-xs font-semibold rounded-full mb-3 capitalize">
                  {project.category}
                </span>
                <h3 className="font-display font-bold text-foreground mb-2 group-hover:text-secondary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

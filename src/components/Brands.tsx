const brands = [
  { name: "Starlink", category: "Conectividade" },
  { name: "Ubiquiti", category: "Conectividade" },
  { name: "MikroTik", category: "Conectividade" },
  { name: "Intelbras", category: "Segurança" },
  { name: "Hikvision", category: "Segurança" },
  { name: "Control ID", category: "Acesso" },
];

const Brands = () => {
  return (
    <section id="marcas" className="py-24 bg-muted">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
            Parceiros & Tecnologias
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
            Trabalhamos com as Melhores Tecnologias do Mercado
          </h2>
          <p className="text-muted-foreground text-lg">
            A ProCamburi possui técnicos treinados para oferecer suporte
            especializado, garantia e produtos originais de todas estas marcas.
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {brands.map((brand, index) => (
            <div
              key={brand.name}
              className="group bg-card rounded-2xl p-8 flex flex-col items-center justify-center border border-border hover:border-secondary/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Brand Logo Placeholder */}
              <div className="w-20 h-20 rounded-xl bg-muted flex items-center justify-center mb-4 grayscale group-hover:grayscale-0 transition-all duration-300">
                <span className="font-display font-bold text-xl text-primary group-hover:text-secondary transition-colors">
                  {brand.name.charAt(0)}
                </span>
              </div>
              <span className="font-semibold text-foreground text-center">
                {brand.name}
              </span>
              <span className="text-xs text-muted-foreground mt-1">
                {brand.category}
              </span>
            </div>
          ))}
        </div>

        {/* Trust Message */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-secondary/10 rounded-full px-6 py-3">
            <span className="w-2 h-2 bg-accent rounded-full" />
            <span className="text-foreground font-medium">
              Produtos Originais com Garantia de Fábrica
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brands;

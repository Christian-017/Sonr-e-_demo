import AnimatedSection from "./AnimatedSection";

const cases = [
  { treatment: "Blanqueamiento Dental", desc: "Paciente con tinción por café y tabaco. Resultado tras una sesión de blanqueamiento profesional." },
  { treatment: "Carillas de Porcelana", desc: "Corrección de forma, color y alineación con 6 carillas ultradelgadas." },
  { treatment: "Implante Dental", desc: "Reposición de pieza perdida con implante de titanio y corona de porcelana." },
];

const BeforeAfterSection = () => (
  <section className="py-20 md:py-28 bg-background">
    <div className="container mx-auto px-6">
      <AnimatedSection className="text-center mb-16">
        <p className="text-sm font-semibold tracking-widest uppercase text-gold mb-3">Resultados</p>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
          Resultados Reales, Sonrisas Reales
        </h2>
      </AnimatedSection>

      <div className="grid gap-8 md:grid-cols-3">
        {cases.map((c, i) => (
          <AnimatedSection key={c.treatment} delay={i * 0.1}>
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              <div className="grid grid-cols-2">
                <div className="aspect-[4/3] bg-peach-dark flex items-center justify-center text-sm text-muted-foreground font-medium">Antes</div>
                <div className="aspect-[4/3] bg-peach flex items-center justify-center text-sm text-muted-foreground font-medium">Después</div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-semibold text-foreground">{c.treatment}</h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{c.desc}</p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>

      <p className="text-center text-[11px] text-muted-foreground mt-8">
        Resultados reales de nuestros pacientes. Cada caso es individual.
      </p>
    </div>
  </section>
);

export default BeforeAfterSection;

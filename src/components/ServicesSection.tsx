import AnimatedSection from "./AnimatedSection";

const services = [
  { icon: "✨", name: "Limpieza Dental Profesional", desc: "Limpieza profunda con ultrasonidos para una boca sana y fresca.", price: "60€", duration: "30 min", badge: "🎁 2x1 primera visita" },
  { icon: "💎", name: "Blanqueamiento Dental", desc: "Dientes hasta 8 tonos más blancos en una sola sesión en clínica.", price: "Desde 250€", duration: "1 hora", badge: null },
  { icon: "🔄", name: "Ortodoncia Invisible (Invisalign)", desc: "Alinea tus dientes sin que nadie lo note. Resultados en 6-18 meses.", price: "Desde 2.500€", duration: "6-18 meses", badge: null },
  { icon: "🦷", name: "Implante Dental", desc: "Implantes de titanio con corona incluida. Tecnología guiada por ordenador.", price: "Desde 800€", duration: "Diagnóstico 30 min", badge: null },
  { icon: "🌟", name: "Carillas de Porcelana", desc: "Transforma tu sonrisa con carillas ultrafinas de aspecto 100% natural.", price: "Desde 400€/ud", duration: "60 min", badge: null },
  { icon: "🔧", name: "Endodoncia", desc: "Salva tu diente natural eliminando la infección de raíz.", price: "Desde 150€", duration: "—", badge: null },
  { icon: "🩹", name: "Empaste", desc: "Restauraciones estéticas del color de tu diente, sin amalgamas.", price: "50€", duration: "45 min", badge: null },
  { icon: "🎯", name: "Revisión + Diagnóstico", desc: "Primera visita completa con radiografía panorámica incluida.", price: "GRATIS", duration: "—", badge: "¡Primera visita sin coste!" },
];

const ServicesSection = () => (
  <section id="servicios" className="py-20 md:py-28 bg-background">
    <div className="container mx-auto px-6">
      <AnimatedSection className="text-center mb-16">
        <p className="text-sm font-semibold tracking-widest uppercase text-gold mb-3">Tratamientos</p>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
          Nuestros Tratamientos
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Soluciones dentales integrales con la última tecnología
        </p>
      </AnimatedSection>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map((s, i) => (
          <AnimatedSection key={s.name} delay={i * 0.05}>
            <div className="group relative h-full bg-card rounded-2xl border border-border p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              {s.badge && (
                <span className="absolute -top-3 right-4 bg-gold text-card text-[11px] font-bold px-3 py-1 rounded-full">
                  {s.badge}
                </span>
              )}
              <span className="text-3xl mb-4 block">{s.icon}</span>
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">{s.name}</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{s.desc}</p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                <span className="text-lg font-bold text-foreground">{s.price}</span>
                <span className="text-xs text-muted-foreground">{s.duration}</span>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;

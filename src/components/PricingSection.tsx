import AnimatedSection from "./AnimatedSection";

const prices = [
  { service: "Limpieza Dental Profesional", price: "60€", duration: "30 min", extra: "🎁 2x1 primera visita" },
  { service: "Blanqueamiento Dental", price: "Desde 250€", duration: "1 hora", extra: "En clínica o en casa" },
  { service: "Ortodoncia Invisible (Invisalign)", price: "Desde 2.500€", duration: "6-18 meses", extra: "Requiere valoración" },
  { service: "Implante Dental (incluye corona)", price: "Desde 800€", duration: "Diagnóstico 30 min", extra: "Requiere valoración + radiografía" },
  { service: "Carillas de Porcelana", price: "Desde 400€/ud", duration: "60 min", extra: "Valoración recomendada" },
  { service: "Endodoncia", price: "Desde 150€", duration: "—", extra: "—" },
  { service: "Empaste", price: "50€", duration: "45 min", extra: "Sin valoración previa" },
  { service: "Revisión + Diagnóstico", price: "GRATIS", duration: "—", extra: "¡Primera visita sin coste!" },
];

const PricingSection = () => (
  <section id="precios" className="py-20 md:py-28 bg-card">
    <div className="container mx-auto px-6">
      <AnimatedSection className="text-center mb-16">
        <p className="text-sm font-semibold tracking-widest uppercase text-gold mb-3">Precios</p>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
          Precios Transparentes, Sin Sorpresas
        </h2>
      </AnimatedSection>

      <AnimatedSection>
        <div className="max-w-4xl mx-auto bg-background rounded-2xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-peach/50">
                  <th className="px-6 py-4 font-semibold text-foreground">Servicio</th>
                  <th className="px-6 py-4 font-semibold text-foreground">Precio</th>
                  <th className="px-6 py-4 font-semibold text-foreground hidden md:table-cell">Duración</th>
                  <th className="px-6 py-4 font-semibold text-foreground hidden lg:table-cell">Extra</th>
                </tr>
              </thead>
              <tbody>
                {prices.map((p) => (
                  <tr key={p.service} className="border-b border-border last:border-0 hover:bg-peach/20 transition-colors">
                    <td className="px-6 py-4 text-foreground font-medium">{p.service}</td>
                    <td className="px-6 py-4">
                      <span className={`font-bold ${p.price === "GRATIS" ? "text-gold" : "text-foreground"}`}>{p.price}</span>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground hidden md:table-cell">{p.duration}</td>
                    <td className="px-6 py-4 text-muted-foreground text-xs hidden lg:table-cell">{p.extra}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mt-12 text-center">
        <div className="bg-peach rounded-2xl p-8 max-w-2xl mx-auto">
          <h3 className="font-display font-semibold text-lg text-foreground mb-2">Financiación hasta 24 meses sin intereses</h3>
          <p className="text-sm text-muted-foreground mb-4">Para tratamientos superiores a 500€</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <span>💳 Tarjeta</span>
            <span>💶 Efectivo</span>
            <span>📱 Bizum</span>
          </div>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default PricingSection;

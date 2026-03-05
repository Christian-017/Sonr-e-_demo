import { Calendar } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const stats = [
  { value: "+2,500", label: "Pacientes" },
  { value: "+15", label: "Años de experiencia" },
  { value: "+10,000", label: "Tratamientos realizados" },
];

const FinalCTA = () => (
  <section className="py-20 md:py-28 bg-foreground">
    <div className="container mx-auto px-6 text-center">
      <AnimatedSection>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
          ¿Listo Para Transformar Tu Sonrisa?
        </h2>
        <p className="text-primary-foreground/70 max-w-lg mx-auto mb-8">
          Reserva hoy tu primera consulta gratuita y da el primer paso hacia la sonrisa que mereces.
        </p>
        <a
          href="#contacto"
          className="inline-flex items-center gap-2 rounded-full bg-card text-foreground px-8 py-4 text-base font-semibold hover:bg-peach transition-colors"
        >
          <Calendar className="h-5 w-5" />
          Reservar Consulta Gratuita
        </a>
      </AnimatedSection>

      <AnimatedSection className="mt-16">
        <div className="flex flex-wrap justify-center gap-12 md:gap-20">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl md:text-4xl font-display font-bold text-gold">{s.value}</p>
              <p className="text-sm text-primary-foreground/60 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default FinalCTA;

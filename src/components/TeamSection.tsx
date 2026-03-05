import AnimatedSection from "./AnimatedSection";

const team = [
  { name: "Dr. Carlos Martínez", role: "Director Médico — Implantología", detail: "15 años de experiencia", emoji: "👨‍⚕️" },
  { name: "Dra. Laura Gómez", role: "Ortodoncia y Estética Dental", detail: "Especialista Invisalign", emoji: "👩‍⚕️" },
  { name: "Dra. Ana Ruiz", role: "Odontología General y Endodoncia", detail: "Trato cercano y profesional", emoji: "👩‍⚕️" },
  { name: "Miguel Ángel Torres", role: "Higienista Dental", detail: "Experto en profilaxis y prevención", emoji: "🧑‍⚕️" },
];

const TeamSection = () => (
  <section id="equipo" className="py-20 md:py-28 bg-background">
    <div className="container mx-auto px-6">
      <AnimatedSection className="text-center mb-16">
        <p className="text-sm font-semibold tracking-widest uppercase text-gold mb-3">Equipo</p>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
          Conoce a Tu Equipo Dental
        </h2>
        <p className="text-muted-foreground">Profesionales apasionados por tu sonrisa</p>
      </AnimatedSection>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m, i) => (
          <AnimatedSection key={m.name} delay={i * 0.1}>
            <div className="text-center bg-card rounded-2xl border border-border p-8 hover:shadow-lg transition-all duration-300">
              <div className="w-24 h-24 mx-auto rounded-full bg-peach flex items-center justify-center text-4xl mb-5">
                {m.emoji}
              </div>
              <h3 className="font-display font-semibold text-foreground text-lg">{m.name}</h3>
              <p className="text-sm text-gold mt-1">{m.role}</p>
              <p className="text-xs text-muted-foreground mt-2">{m.detail}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default TeamSection;

import AnimatedSection from "./AnimatedSection";
import clinicImage from "@/assets/clinic-interior.jpg";

const benefits = [
  { icon: "🏆", title: "+15 años de experiencia", desc: "En implantología y estética dental avanzada." },
  { icon: "🦷", title: "Tecnología de vanguardia", desc: "Escáner intraoral 3D, radiografía digital y cirugía guiada." },
  { icon: "💰", title: "Financiación sin intereses", desc: "Hasta 24 meses para tratamientos superiores a 500€." },
  { icon: "🩺", title: "Primera consulta GRATIS", desc: "Incluye revisión, diagnóstico y radiografía panorámica." },
  { icon: "⏰", title: "Horario amplio", desc: "L-V 9:00-20:00 | Sáb 10:00-14:00." },
  { icon: "📞", title: "Urgencias 24h", desc: "Teléfono de urgencias para pacientes de la clínica." },
  { icon: "🤝", title: "Trato personalizado", desc: "Cercano, profesional y sin prisas." },
  { icon: "💳", title: "Pago flexible", desc: "Efectivo, tarjeta y Bizum." },
];

const WhyUsSection = () => (
  <section className="py-20 md:py-28 bg-card">
    <div className="container mx-auto px-6">
      <AnimatedSection className="text-center mb-16">
        <p className="text-sm font-semibold tracking-widest uppercase text-gold mb-3">Diferencia</p>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">
          ¿Por Qué Sonríe+?
        </h2>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <AnimatedSection>
          <img
            src={clinicImage}
            alt="Interior de la clínica dental Sonríe+"
            className="rounded-3xl shadow-xl w-full aspect-square object-cover"
            loading="lazy"
          />
        </AnimatedSection>

        <div className="grid gap-5 sm:grid-cols-2">
          {benefits.map((b, i) => (
            <AnimatedSection key={b.title} delay={i * 0.05}>
              <div className="flex gap-3 items-start">
                <span className="text-2xl flex-shrink-0">{b.icon}</span>
                <div>
                  <h3 className="font-semibold text-foreground text-sm">{b.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{b.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default WhyUsSection;

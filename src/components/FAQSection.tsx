import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import AnimatedSection from "./AnimatedSection";

const faqs = [
  { q: "¿La primera consulta es gratuita?", a: "Sí, la primera visita incluye revisión completa, diagnóstico y radiografía panorámica sin coste. Te daremos un plan de tratamiento personalizado." },
  { q: "¿Cuánto dura un tratamiento de Invisalign?", a: "Depende de cada caso, pero generalmente entre 6 y 18 meses. En la primera visita gratuita te damos un tiempo estimado exacto." },
  { q: "¿Duele ponerse un implante?", a: "No. Se realiza con anestesia local y la mayoría de pacientes describen la experiencia como menos molesta que una extracción. Además, ofrecemos sedación consciente para pacientes con ansiedad." },
  { q: "¿Ofrecéis financiación?", a: "Sí, ofrecemos financiación de hasta 24 meses sin intereses para tratamientos superiores a 500€." },
  { q: "¿Aceptáis mi seguro dental?", a: "Trabajamos con Sanitas, Adeslas, Mapfre Salud y DKV. Si tienes otro seguro, consúltanos y te informamos." },
  { q: "¿Puedo agendar cita online?", a: "Sí, puedes agendar directamente desde nuestra web, por teléfono, o por WhatsApp. Nuestro asistente te ayudará a encontrar el mejor horario." },
  { q: "¿Qué hago si tengo una urgencia dental fuera de horario?", a: "Disponemos de un teléfono de urgencias 24h para pacientes de la clínica." },
  { q: "¿Cuánto tarda un blanqueamiento?", a: "El blanqueamiento en clínica se realiza en una sola sesión de aproximadamente 1 hora. Los resultados son inmediatos." },
];

const FAQSection = () => (
  <section id="faq" className="py-20 md:py-28 bg-background">
    <div className="container mx-auto px-6">
      <AnimatedSection className="text-center mb-16">
        <p className="text-sm font-semibold tracking-widest uppercase text-gold mb-3">FAQ</p>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">
          Preguntas Frecuentes
        </h2>
      </AnimatedSection>

      <AnimatedSection>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="bg-card rounded-xl border border-border px-6">
                <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default FAQSection;

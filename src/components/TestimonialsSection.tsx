import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { useLanguage } from "@/contexts/LanguageContext";

const TestimonialsSection = () => {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);

  const testimonials = [
    { name: "María G.", textKey: "testimonials.t1", treatmentKey: "testimonials.t1.treatment" },
    { name: "Javier R.", textKey: "testimonials.t2", treatmentKey: "testimonials.t2.treatment" },
    { name: "Lucía M.", textKey: "testimonials.t3", treatmentKey: "testimonials.t3.treatment" },
    { name: "Andrés P.", textKey: "testimonials.t4", treatmentKey: "testimonials.t4.treatment" },
    { name: "Carmen S.", textKey: "testimonials.t5", treatmentKey: "testimonials.t5.treatment" },
  ];

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section id="opiniones" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-gold mb-3">{t("testimonials.label")}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">{t("testimonials.title")}</h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <span className="text-sm font-semibold text-foreground">Google Reviews</span>
            <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-gold text-gold" />)}</div>
            <span className="text-sm text-muted-foreground">{t("testimonials.google")}</span>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="relative max-w-3xl mx-auto">
            <div className="bg-background rounded-3xl p-8 md:p-12 text-center border border-border">
              <div className="w-16 h-16 mx-auto rounded-full bg-peach flex items-center justify-center text-2xl mb-6">{testimonials[current].name[0]}</div>
              <div className="flex justify-center gap-1 mb-4">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-gold text-gold" />)}</div>
              <p className="text-lg md:text-xl text-foreground italic leading-relaxed mb-6">"{t(testimonials[current].textKey)}"</p>
              <p className="font-display font-semibold text-foreground">{testimonials[current].name}</p>
              <p className="text-sm text-gold">{t(testimonials[current].treatmentKey)}</p>
            </div>
            <div className="flex justify-center gap-3 mt-8">
              <button onClick={prev} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-foreground hover:text-primary-foreground transition-colors" aria-label="Anterior"><ChevronLeft className="h-4 w-4" /></button>
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-gold w-6" : "bg-border"}`} aria-label={`Testimonio ${i + 1}`} />
                ))}
              </div>
              <button onClick={next} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-foreground hover:text-primary-foreground transition-colors" aria-label="Siguiente"><ChevronRight className="h-4 w-4" /></button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default TestimonialsSection;

import AnimatedSection from "./AnimatedSection";
import { useLanguage } from "@/contexts/LanguageContext";
import clinicImage from "@/assets/clinic-interior.jpg";

const WhyUsSection = () => {
  const { t } = useLanguage();

  const benefits = [
    { icon: "🏆", titleKey: "why.b1.title", descKey: "why.b1.desc" },
    { icon: "🦷", titleKey: "why.b2.title", descKey: "why.b2.desc" },
    { icon: "💰", titleKey: "why.b3.title", descKey: "why.b3.desc" },
    { icon: "🩺", titleKey: "why.b4.title", descKey: "why.b4.desc" },
    { icon: "⏰", titleKey: "why.b5.title", descKey: "why.b5.desc" },
    { icon: "📞", titleKey: "why.b6.title", descKey: "why.b6.desc" },
    { icon: "🤝", titleKey: "why.b7.title", descKey: "why.b7.desc" },
    { icon: "💳", titleKey: "why.b8.title", descKey: "why.b8.desc" },
  ];

  return (
    <section className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-gold mb-3">{t("why.label")}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">{t("why.title")}</h2>
        </AnimatedSection>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <img src={clinicImage} alt="Interior de la clínica dental Sonríe+" className="rounded-3xl shadow-xl w-full aspect-square object-cover" loading="lazy" />
          </AnimatedSection>
          <div className="grid gap-5 sm:grid-cols-2">
            {benefits.map((b, i) => (
              <AnimatedSection key={b.titleKey} delay={i * 0.05}>
                <div className="flex gap-3 items-start">
                  <span className="text-2xl flex-shrink-0">{b.icon}</span>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">{t(b.titleKey)}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{t(b.descKey)}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;

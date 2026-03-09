import AnimatedSection from "./AnimatedSection";
import { useLanguage } from "@/contexts/LanguageContext";

const ServicesSection = () => {
  const { t } = useLanguage();

  const services = [
    { icon: "✨", nameKey: "services.s1.name", descKey: "services.s1.desc", price: "60€", duration: "30 min", badgeKey: "services.s1.badge" },
    { icon: "💎", nameKey: "services.s2.name", descKey: "services.s2.desc", price: "Desde 250€", duration: "1 hora", badgeKey: null },
    { icon: "🔄", nameKey: "services.s3.name", descKey: "services.s3.desc", price: "Desde 2.500€", durationKey: "services.s3.duration", badgeKey: null },
    { icon: "🦷", nameKey: "services.s4.name", descKey: "services.s4.desc", price: "Desde 800€", durationKey: "services.s4.duration", badgeKey: null },
    { icon: "🌟", nameKey: "services.s5.name", descKey: "services.s5.desc", price: "Desde 400€/ud", duration: "60 min", badgeKey: null },
    { icon: "🔧", nameKey: "services.s6.name", descKey: "services.s6.desc", price: "Desde 150€", duration: "—", badgeKey: null },
    { icon: "🩹", nameKey: "services.s7.name", descKey: "services.s7.desc", price: "50€", duration: "45 min", badgeKey: null },
    { icon: "🎯", nameKey: "services.s8.name", descKey: "services.s8.desc", price: "GRATIS", duration: "—", badgeKey: "services.s8.badge" },
  ];

  return (
    <section id="servicios" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-gold mb-3">{t("services.label")}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">{t("services.title")}</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">{t("services.subtitle")}</p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s, i) => (
            <AnimatedSection key={s.nameKey} delay={i * 0.05}>
              <div className="group relative h-full bg-card rounded-2xl border border-border p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                {s.badgeKey && (
                  <span className="absolute -top-3 right-4 bg-gold text-card text-[11px] font-bold px-3 py-1 rounded-full">{t(s.badgeKey)}</span>
                )}
                <span className="text-3xl mb-4 block">{s.icon}</span>
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">{t(s.nameKey)}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{t(s.descKey)}</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                  <span className="text-lg font-bold text-foreground">{s.price}</span>
                  <span className="text-xs text-muted-foreground">{s.durationKey ? t(s.durationKey) : s.duration}</span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

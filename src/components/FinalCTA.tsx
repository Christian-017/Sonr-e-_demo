import { Calendar } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { useLanguage } from "@/contexts/LanguageContext";

const FinalCTA = () => {
  const { t } = useLanguage();

  const stats = [
    { value: "+2,500", labelKey: "cta.patients" },
    { value: "+15", labelKey: "cta.experience" },
    { value: "+10,000", labelKey: "cta.treatments" },
  ];

  return (
    <section className="py-20 md:py-28 bg-foreground">
      <div className="container mx-auto px-6 text-center">
        <AnimatedSection>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-4">{t("cta.title")}</h2>
          <p className="text-primary-foreground/70 max-w-lg mx-auto mb-8">{t("cta.subtitle")}</p>
          <a href="#contacto" className="inline-flex items-center gap-2 rounded-full bg-card text-foreground px-8 py-4 text-base font-semibold hover:bg-peach transition-colors">
            <Calendar className="h-5 w-5" />{t("cta.button")}
          </a>
        </AnimatedSection>
        <AnimatedSection className="mt-16">
          <div className="flex flex-wrap justify-center gap-12 md:gap-20">
            {stats.map((s) => (
              <div key={s.labelKey}>
                <p className="text-3xl md:text-4xl font-display font-bold text-gold">{s.value}</p>
                <p className="text-sm text-primary-foreground/60 mt-1">{t(s.labelKey)}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default FinalCTA;

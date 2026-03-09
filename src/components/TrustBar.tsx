import AnimatedSection from "./AnimatedSection";
import { useLanguage } from "@/contexts/LanguageContext";

const insurers = ["Sanitas", "Adeslas", "Mapfre Salud", "DKV"];

const TrustBar = () => {
  const { t } = useLanguage();
  return (
    <section className="py-10 bg-card border-y border-border">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <p className="text-center text-sm text-muted-foreground mb-6">{t("trust.text")}</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {insurers.map((name) => (
              <span key={name} className="text-lg md:text-xl font-display font-semibold text-muted-foreground/50">{name}</span>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default TrustBar;

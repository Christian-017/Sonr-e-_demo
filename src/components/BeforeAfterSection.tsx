import AnimatedSection from "./AnimatedSection";
import { useLanguage } from "@/contexts/LanguageContext";
import baBlanqAntes from "@/assets/ba-blanqueamiento-antes.png";
import baBlanqDespues from "@/assets/ba-blanqueamiento-despues.png";
import baCarillasAntes from "@/assets/ba-carillas-antes.png";
import baCarillasDespues from "@/assets/ba-carillas-despues.png";
import baImplanteAntes from "@/assets/ba-implante-antes.png";
import baImplanteDespues from "@/assets/ba-implante-despues.png";

const cases = [
  { nameKey: "ba.c1.name", descKey: "ba.c1.desc", before: baBlanqAntes, after: baBlanqDespues },
  { nameKey: "ba.c2.name", descKey: "ba.c2.desc", before: baCarillasAntes, after: baCarillasDespues },
  { nameKey: "ba.c3.name", descKey: "ba.c3.desc", before: baImplanteAntes, after: baImplanteDespues },
];

const BeforeAfterSection = () => {
  const { t } = useLanguage();
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-gold mb-3">{t("ba.label")}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">{t("ba.title")}</h2>
        </AnimatedSection>

        <div className="grid gap-8 md:grid-cols-3">
          {cases.map((c, i) => (
            <AnimatedSection key={c.nameKey} delay={i * 0.1}>
              <div className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img src={c.before} alt={`${t(c.nameKey)} - ${t("ba.before")}`} className="w-full aspect-[4/3] object-cover" loading="lazy" />
                    <span className="absolute bottom-2 left-2 bg-foreground/80 text-primary-foreground text-[10px] font-semibold px-2.5 py-1 rounded-full">{t("ba.before")}</span>
                  </div>
                  <div className="relative">
                    <img src={c.after} alt={`${t(c.nameKey)} - ${t("ba.after")}`} className="w-full aspect-[4/3] object-cover" loading="lazy" />
                    <span className="absolute bottom-2 right-2 bg-gold text-card text-[10px] font-semibold px-2.5 py-1 rounded-full">{t("ba.after")}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-foreground">{t(c.nameKey)}</h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{t(c.descKey)}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <p className="text-center text-[11px] text-muted-foreground mt-8">{t("ba.disclaimer")}</p>
      </div>
    </section>
  );
};

export default BeforeAfterSection;

import AnimatedSection from "./AnimatedSection";
import { useLanguage } from "@/contexts/LanguageContext";

const PricingSection = () => {
  const { t } = useLanguage();

  const prices = [
    { serviceKey: "services.s1.name", price: "60€", duration: "30 min", extraKey: "services.s1.badge" },
    { serviceKey: "services.s2.name", price: "Desde 250€", duration: "1 hora", extra: "En clínica o en casa" },
    { serviceKey: "services.s3.name", price: "Desde 2.500€", durationKey: "services.s3.duration", extra: "" },
    { serviceKey: "services.s4.name", price: "Desde 800€", durationKey: "services.s4.duration", extra: "" },
    { serviceKey: "services.s5.name", price: "Desde 400€/ud", duration: "60 min", extra: "" },
    { serviceKey: "services.s6.name", price: "Desde 150€", duration: "—", extra: "—" },
    { serviceKey: "services.s7.name", price: "50€", duration: "45 min", extra: "" },
    { serviceKey: "services.s8.name", price: "GRATIS", duration: "—", extraKey: "services.s8.badge" },
  ];

  return (
    <section id="precios" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-gold mb-3">{t("pricing.label")}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">{t("pricing.title")}</h2>
        </AnimatedSection>
        <AnimatedSection>
          <div className="max-w-4xl mx-auto bg-background rounded-2xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-peach/50">
                    <th className="px-6 py-4 font-semibold text-foreground">{t("pricing.service")}</th>
                    <th className="px-6 py-4 font-semibold text-foreground">{t("pricing.price")}</th>
                    <th className="px-6 py-4 font-semibold text-foreground hidden md:table-cell">{t("pricing.duration")}</th>
                    <th className="px-6 py-4 font-semibold text-foreground hidden lg:table-cell">{t("pricing.extra")}</th>
                  </tr>
                </thead>
                <tbody>
                  {prices.map((p) => (
                    <tr key={p.serviceKey} className="border-b border-border last:border-0 hover:bg-peach/20 transition-colors">
                      <td className="px-6 py-4 text-foreground font-medium">{t(p.serviceKey)}</td>
                      <td className="px-6 py-4"><span className={`font-bold ${p.price === "GRATIS" ? "text-gold" : "text-foreground"}`}>{p.price}</span></td>
                      <td className="px-6 py-4 text-muted-foreground hidden md:table-cell">{p.durationKey ? t(p.durationKey) : p.duration}</td>
                      <td className="px-6 py-4 text-muted-foreground text-xs hidden lg:table-cell">{p.extraKey ? t(p.extraKey) : (p.extra || "—")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </AnimatedSection>
        <AnimatedSection className="mt-12 text-center">
          <div className="bg-peach rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="font-display font-semibold text-lg text-foreground mb-2">{t("pricing.financing")}</h3>
            <p className="text-sm text-muted-foreground mb-4">{t("pricing.financing.sub")}</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <span>{t("pricing.card")}</span>
              <span>{t("pricing.cash")}</span>
              <span>{t("pricing.bizum")}</span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default PricingSection;

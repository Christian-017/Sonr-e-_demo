import { useState } from "react";
import { Calendar, Phone } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { useLanguage } from "@/contexts/LanguageContext";

const ContactSection = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", service: "", date: "", time: "Mañana", message: "" });

  const services = [
    t("services.s1.name"), t("services.s2.name"), t("services.s3.name"), t("services.s4.name"),
    t("services.s5.name"), t("services.s6.name"), t("services.s7.name"), t("services.s8.name"),
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(t("contact.thanks"));
  };

  const update = (field: string, value: string) => setFormData(prev => ({ ...prev, [field]: value }));

  return (
    <section id="contacto" className="py-20 md:py-28 bg-peach">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-gold mb-3">{t("contact.label")}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">{t("contact.title")}</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">{t("contact.subtitle")}</p>
        </AnimatedSection>
        <AnimatedSection>
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-card rounded-3xl p-8 md:p-12 shadow-xl">
            <div className="grid gap-5 sm:grid-cols-2">
              <input type="text" placeholder={t("contact.name")} required value={formData.name} onChange={e => update("name", e.target.value)} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/30" />
              <input type="tel" placeholder={t("contact.phone")} required value={formData.phone} onChange={e => update("phone", e.target.value)} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/30" />
              <input type="email" placeholder="Email" value={formData.email} onChange={e => update("email", e.target.value)} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/30" />
              <select value={formData.service} onChange={e => update("service", e.target.value)} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/30">
                <option value="">{t("contact.service")}</option>
                {services.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <input type="date" value={formData.date} onChange={e => update("date", e.target.value)} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/30" />
              <div className="flex gap-3">
                {[{ key: "contact.morning", val: "Mañana" }, { key: "contact.afternoon", val: "Tarde" }].map(({ key, val }) => (
                  <button key={val} type="button" onClick={() => update("time", val)}
                    className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${formData.time === val ? "bg-foreground text-primary-foreground border-foreground" : "border-border text-foreground hover:bg-peach"}`}>
                    {t(key)}
                  </button>
                ))}
              </div>
            </div>
            <textarea placeholder={t("contact.message")} value={formData.message} onChange={e => update("message", e.target.value)} rows={3} className="w-full mt-5 rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/30 resize-none" />
            <button type="submit" className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-8 py-4 text-base font-semibold text-primary-foreground hover:opacity-90 transition-opacity">
              <Calendar className="h-5 w-5" />{t("contact.submit")}
            </button>
            <p className="text-center mt-5 text-sm text-muted-foreground flex items-center justify-center gap-2">
              <Phone className="h-4 w-4" />{t("contact.call")} <a href="tel:+34910123456" className="font-semibold text-foreground underline">+34 910 123 456</a>
            </p>
          </form>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ContactSection;

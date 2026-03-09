import { Instagram, Facebook, Linkedin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { lang, setLang, t } = useLanguage();

  return (
    <footer className="bg-foreground text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          <div>
            <h3 className="text-2xl font-display font-bold mb-4">Sonríe<span className="text-gold">+</span></h3>
            <p className="text-sm text-primary-foreground/60 leading-relaxed">{t("footer.desc")}</p>
            <div className="flex gap-3 mt-5">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/10 transition-colors" aria-label="Red social">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">{t("footer.contact")}</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li>Calle Gran Vía 45, 2ºB</li><li>Madrid 28013</li><li>+34 910 123 456</li><li>info@sonrieplus.es</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">{t("footer.schedule")}</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li>{t("footer.weekdays")}</li><li>{t("footer.saturday")}</li><li>{t("footer.sunday")}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">{t("footer.legal")}</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li><a href="#" className="hover:text-primary-foreground transition-colors">{t("footer.privacy")}</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">{t("footer.terms")}</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">{t("footer.cookies")}</a></li>
            </ul>
            <button onClick={() => setLang(lang === "es" ? "en" : "es")} className="text-xs text-primary-foreground/40 mt-4 hover:text-primary-foreground/60 transition-colors">
              <span className={lang === "es" ? "text-primary-foreground/80 font-bold" : ""}>ES</span>{" | "}<span className={lang === "en" ? "text-primary-foreground/80 font-bold" : ""}>EN</span>
            </button>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 pt-8 text-center text-xs text-primary-foreground/40">{t("footer.copyright")}</div>
      </div>
    </footer>
  );
};

export default Footer;

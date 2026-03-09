import { useState, useEffect } from "react";
import { Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Navbar = () => {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t("nav.services"), href: "#servicios" },
    { label: t("nav.team"), href: "#equipo" },
    { label: t("nav.testimonials"), href: "#opiniones" },
    { label: t("nav.pricing"), href: "#precios" },
    { label: t("nav.faq"), href: "#faq" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass shadow-sm" : "bg-transparent"}`}>
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <span className="text-2xl font-display font-bold tracking-tight text-foreground">
            Sonríe<span className="text-gold">+</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">{l.label}</a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => setLang(lang === "es" ? "en" : "es")}
            className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-lg hover:bg-foreground/5"
          >
            <span className={lang === "es" ? "text-foreground font-bold" : ""}>ES</span>
            {" | "}
            <span className={lang === "en" ? "text-foreground font-bold" : ""}>EN</span>
          </button>
          <a href="#contacto" className="inline-flex items-center gap-2 rounded-full border border-foreground px-5 py-2.5 text-sm font-medium text-foreground hover:bg-foreground hover:text-primary-foreground transition-all duration-300">
            <Calendar className="h-4 w-4" />
            {t("nav.contact")}
          </a>
        </div>

        <button className="md:hidden flex flex-col gap-1.5" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          <span className={`block h-0.5 w-6 bg-foreground transition-transform ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-0.5 w-6 bg-foreground transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-foreground transition-transform ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden glass border-t border-border px-6 py-6 space-y-4">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="block text-base font-medium text-foreground" onClick={() => setMobileOpen(false)}>{l.label}</a>
          ))}
          <button onClick={() => { setLang(lang === "es" ? "en" : "es"); setMobileOpen(false); }} className="text-sm font-medium text-muted-foreground">
            <span className={lang === "es" ? "text-foreground font-bold" : ""}>ES</span>{" | "}<span className={lang === "en" ? "text-foreground font-bold" : ""}>EN</span>
          </button>
          <a href="#contacto" className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-primary-foreground" onClick={() => setMobileOpen(false)}>
            <Calendar className="h-4 w-4" />
            {t("nav.contact")}
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

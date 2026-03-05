import { Instagram, Facebook, Linkedin } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground pt-16 pb-8">
    <div className="container mx-auto px-6">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 mb-12">
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-display font-bold mb-4">
            Sonríe<span className="text-gold">+</span>
          </h3>
          <p className="text-sm text-primary-foreground/60 leading-relaxed">
            Clínica dental premium en el corazón de Madrid. Tu sonrisa, nuestra pasión.
          </p>
          <div className="flex gap-3 mt-5">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/10 transition-colors" aria-label="Red social">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-4 text-sm">Contacto</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/60">
            <li>Calle Gran Vía 45, 2ºB</li>
            <li>Madrid 28013</li>
            <li>+34 910 123 456</li>
            <li>info@sonrieplus.es</li>
          </ul>
        </div>

        {/* Schedule */}
        <div>
          <h4 className="font-semibold mb-4 text-sm">Horario</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/60">
            <li>Lunes - Viernes: 9:00 - 20:00</li>
            <li>Sábado: 10:00 - 14:00</li>
            <li>Domingo: Cerrado</li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="font-semibold mb-4 text-sm">Legal</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/60">
            <li><a href="#" className="hover:text-primary-foreground transition-colors">Política de Privacidad</a></li>
            <li><a href="#" className="hover:text-primary-foreground transition-colors">Aviso Legal</a></li>
            <li><a href="#" className="hover:text-primary-foreground transition-colors">Política de Cookies</a></li>
          </ul>
          <p className="text-xs text-primary-foreground/40 mt-4">ES | EN</p>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 pt-8 text-center text-xs text-primary-foreground/40">
        © 2026 Clínica Dental Sonríe+. Todos los derechos reservados.
      </div>
    </div>
  </footer>
);

export default Footer;

import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "es" | "en";

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Lang, string>> = {
  // Navbar
  "nav.services": { es: "Servicios", en: "Services" },
  "nav.team": { es: "Equipo", en: "Team" },
  "nav.testimonials": { es: "Opiniones", en: "Reviews" },
  "nav.pricing": { es: "Precios", en: "Pricing" },
  "nav.faq": { es: "FAQ", en: "FAQ" },
  "nav.contact": { es: "Contáctanos", en: "Contact Us" },

  // Hero
  "hero.title1": { es: "Tu Sonrisa Perfecta", en: "Your Perfect Smile" },
  "hero.title2": { es: "Comienza Aquí", en: "Starts Here" },
  "hero.subtitle": {
    es: "Clínica dental premium en el corazón de Madrid. Tecnología de vanguardia, trato personalizado y resultados que hablan por sí solos.",
    en: "Premium dental clinic in the heart of Madrid. Cutting-edge technology, personalized care and results that speak for themselves.",
  },
  "hero.cta": { es: "Reserva tu Consulta Gratis", en: "Book Your Free Consultation" },
  "hero.cta2": { es: "Conoce Nuestros Servicios", en: "Discover Our Services" },
  "hero.implants1": { es: "Sistema de", en: "Digital" },
  "hero.implants2": { es: "Implantes Digitales", en: "Implant System" },
  "hero.reviews": { es: "Reseñas", en: "Reviews" },

  // Trust
  "trust.text": { es: "Trabajamos con las principales aseguradoras", en: "We work with major insurance providers" },

  // Services
  "services.label": { es: "Tratamientos", en: "Treatments" },
  "services.title": { es: "Nuestros Tratamientos", en: "Our Treatments" },
  "services.subtitle": { es: "Soluciones dentales integrales con la última tecnología", en: "Comprehensive dental solutions with the latest technology" },
  "services.s1.name": { es: "Limpieza Dental Profesional", en: "Professional Dental Cleaning" },
  "services.s1.desc": { es: "Limpieza profunda con ultrasonidos para una boca sana y fresca.", en: "Deep cleaning with ultrasound for a healthy, fresh mouth." },
  "services.s1.badge": { es: "🎁 2x1 primera visita", en: "🎁 2x1 first visit" },
  "services.s2.name": { es: "Blanqueamiento Dental", en: "Teeth Whitening" },
  "services.s2.desc": { es: "Dientes hasta 8 tonos más blancos en una sola sesión en clínica.", en: "Teeth up to 8 shades whiter in a single in-clinic session." },
  "services.s3.name": { es: "Ortodoncia Invisible (Invisalign)", en: "Clear Aligners (Invisalign)" },
  "services.s3.desc": { es: "Alinea tus dientes sin que nadie lo note. Resultados en 6-18 meses.", en: "Align your teeth without anyone noticing. Results in 6-18 months." },
  "services.s3.duration": { es: "6-18 meses", en: "6-18 months" },
  "services.s4.name": { es: "Implante Dental", en: "Dental Implant" },
  "services.s4.desc": { es: "Implantes de titanio con corona incluida. Tecnología guiada por ordenador.", en: "Titanium implants with crown included. Computer-guided technology." },
  "services.s4.duration": { es: "Diagnóstico 30 min", en: "Diagnosis 30 min" },
  "services.s5.name": { es: "Carillas de Porcelana", en: "Porcelain Veneers" },
  "services.s5.desc": { es: "Transforma tu sonrisa con carillas ultrafinas de aspecto 100% natural.", en: "Transform your smile with ultra-thin veneers with a 100% natural look." },
  "services.s6.name": { es: "Endodoncia", en: "Root Canal" },
  "services.s6.desc": { es: "Salva tu diente natural eliminando la infección de raíz.", en: "Save your natural tooth by removing root infection." },
  "services.s7.name": { es: "Empaste", en: "Filling" },
  "services.s7.desc": { es: "Restauraciones estéticas del color de tu diente, sin amalgamas.", en: "Aesthetic tooth-colored restorations, no amalgams." },
  "services.s8.name": { es: "Revisión + Diagnóstico", en: "Checkup + Diagnosis" },
  "services.s8.desc": { es: "Primera visita completa con radiografía panorámica incluida.", en: "Complete first visit with panoramic X-ray included." },
  "services.s8.badge": { es: "¡Primera visita sin coste!", en: "First visit free!" },

  // Why Us
  "why.label": { es: "Diferencia", en: "Difference" },
  "why.title": { es: "¿Por Qué Sonríe+?", en: "Why Sonríe+?" },
  "why.b1.title": { es: "+15 años de experiencia", en: "+15 years of experience" },
  "why.b1.desc": { es: "En implantología y estética dental avanzada.", en: "In implantology and advanced dental aesthetics." },
  "why.b2.title": { es: "Tecnología de vanguardia", en: "Cutting-edge technology" },
  "why.b2.desc": { es: "Escáner intraoral 3D, radiografía digital y cirugía guiada.", en: "3D intraoral scanner, digital X-ray and guided surgery." },
  "why.b3.title": { es: "Financiación sin intereses", en: "Interest-free financing" },
  "why.b3.desc": { es: "Hasta 24 meses para tratamientos superiores a 500€.", en: "Up to 24 months for treatments over €500." },
  "why.b4.title": { es: "Primera consulta GRATIS", en: "First consultation FREE" },
  "why.b4.desc": { es: "Incluye revisión, diagnóstico y radiografía panorámica.", en: "Includes checkup, diagnosis and panoramic X-ray." },
  "why.b5.title": { es: "Horario amplio", en: "Extended hours" },
  "why.b5.desc": { es: "L-V 9:00-20:00 | Sáb 10:00-14:00.", en: "Mon-Fri 9:00-20:00 | Sat 10:00-14:00." },
  "why.b6.title": { es: "Urgencias 24h", en: "24h Emergencies" },
  "why.b6.desc": { es: "Teléfono de urgencias para pacientes de la clínica.", en: "Emergency phone for clinic patients." },
  "why.b7.title": { es: "Trato personalizado", en: "Personalized care" },
  "why.b7.desc": { es: "Cercano, profesional y sin prisas.", en: "Close, professional and unhurried." },
  "why.b8.title": { es: "Pago flexible", en: "Flexible payment" },
  "why.b8.desc": { es: "Efectivo, tarjeta y Bizum.", en: "Cash, card and Bizum." },

  // Team
  "team.label": { es: "Equipo", en: "Team" },
  "team.title": { es: "Conoce a Tu Equipo Dental", en: "Meet Your Dental Team" },
  "team.subtitle": { es: "Profesionales apasionados por tu sonrisa", en: "Professionals passionate about your smile" },
  "team.m1.role": { es: "Director Médico — Implantología", en: "Medical Director — Implantology" },
  "team.m1.detail": { es: "15 años de experiencia", en: "15 years of experience" },
  "team.m2.role": { es: "Ortodoncia y Estética Dental", en: "Orthodontics & Dental Aesthetics" },
  "team.m2.detail": { es: "Especialista Invisalign", en: "Invisalign Specialist" },
  "team.m3.role": { es: "Odontología General y Endodoncia", en: "General Dentistry & Endodontics" },
  "team.m3.detail": { es: "Trato cercano y profesional", en: "Close and professional care" },
  "team.m4.role": { es: "Higienista Dental", en: "Dental Hygienist" },
  "team.m4.detail": { es: "Experto en profilaxis y prevención", en: "Expert in prophylaxis and prevention" },

  // Testimonials
  "testimonials.label": { es: "Opiniones", en: "Reviews" },
  "testimonials.title": { es: "Lo Que Dicen Nuestros Pacientes", en: "What Our Patients Say" },
  "testimonials.google": { es: "4.9/5 — Más de 2,500 opiniones", en: "4.9/5 — Over 2,500 reviews" },
  "testimonials.t1": { es: "Llevaba años sin atreverme a sonreír en las fotos. Después de una sesión de blanqueamiento, ¡no paro de hacerlo! El equipo es increíble.", en: "For years I didn't dare smile in photos. After one whitening session, I can't stop! The team is amazing." },
  "testimonials.t1.treatment": { es: "Blanqueamiento", en: "Whitening" },
  "testimonials.t2": { es: "Me daba pánico el implante, pero el Dr. Martínez me lo explicó todo paso a paso. No sentí nada y el resultado es perfecto.", en: "I was terrified of the implant, but Dr. Martínez explained everything step by step. I felt nothing and the result is perfect." },
  "testimonials.t2.treatment": { es: "Implante dental", en: "Dental Implant" },
  "testimonials.t3": { es: "La ortodoncia invisible cambió mi vida. Nadie notaba que la llevaba y en 10 meses tenía la sonrisa que siempre quise.", en: "Clear aligners changed my life. Nobody noticed I was wearing them and in 10 months I had the smile I always wanted." },
  "testimonials.t3.treatment": { es: "Invisalign", en: "Invisalign" },
  "testimonials.t4": { es: "Primera visita gratuita y trato de 10. Me hicieron un plan personalizado y me explicaron todo con calma. Muy recomendable.", en: "Free first visit and top-notch care. They made a personalized plan and explained everything calmly. Highly recommended." },
  "testimonials.t4.treatment": { es: "Limpieza + Revisión", en: "Cleaning + Checkup" },
  "testimonials.t5": { es: "Las carillas quedaron absolutamente naturales. La Dra. Gómez es una artista. La mejor inversión que he hecho.", en: "The veneers look absolutely natural. Dr. Gómez is an artist. The best investment I've ever made." },
  "testimonials.t5.treatment": { es: "Carillas de porcelana", en: "Porcelain Veneers" },

  // Before/After
  "ba.label": { es: "Resultados", en: "Results" },
  "ba.title": { es: "Resultados Reales, Sonrisas Reales", en: "Real Results, Real Smiles" },
  "ba.before": { es: "Antes", en: "Before" },
  "ba.after": { es: "Después", en: "After" },
  "ba.c1.name": { es: "Blanqueamiento Dental", en: "Teeth Whitening" },
  "ba.c1.desc": { es: "Paciente con tinción por café y tabaco. Resultado tras una sesión de blanqueamiento profesional.", en: "Patient with coffee and tobacco staining. Result after one professional whitening session." },
  "ba.c2.name": { es: "Carillas de Porcelana", en: "Porcelain Veneers" },
  "ba.c2.desc": { es: "Corrección de forma, color y alineación con 6 carillas ultradelgadas.", en: "Correction of shape, color and alignment with 6 ultra-thin veneers." },
  "ba.c3.name": { es: "Implante Dental", en: "Dental Implant" },
  "ba.c3.desc": { es: "Reposición de pieza perdida con implante de titanio y corona de porcelana.", en: "Replacement of missing tooth with titanium implant and porcelain crown." },
  "ba.disclaimer": { es: "Resultados reales de nuestros pacientes. Cada caso es individual.", en: "Real results from our patients. Each case is individual." },

  // Pricing
  "pricing.label": { es: "Precios", en: "Pricing" },
  "pricing.title": { es: "Precios Transparentes, Sin Sorpresas", en: "Transparent Pricing, No Surprises" },
  "pricing.service": { es: "Servicio", en: "Service" },
  "pricing.price": { es: "Precio", en: "Price" },
  "pricing.duration": { es: "Duración", en: "Duration" },
  "pricing.extra": { es: "Extra", en: "Extra" },
  "pricing.financing": { es: "Financiación hasta 24 meses sin intereses", en: "Financing up to 24 months interest-free" },
  "pricing.financing.sub": { es: "Para tratamientos superiores a 500€", en: "For treatments over €500" },
  "pricing.card": { es: "💳 Tarjeta", en: "💳 Card" },
  "pricing.cash": { es: "💶 Efectivo", en: "💶 Cash" },
  "pricing.bizum": { es: "📱 Bizum", en: "📱 Bizum" },

  // Contact
  "contact.label": { es: "Cita", en: "Appointment" },
  "contact.title": { es: "Reserva Tu Cita Ahora", en: "Book Your Appointment Now" },
  "contact.subtitle": { es: "Tu primera consulta es completamente gratuita. Incluye revisión, diagnóstico y radiografía panorámica.", en: "Your first consultation is completely free. Includes checkup, diagnosis and panoramic X-ray." },
  "contact.name": { es: "Nombre completo *", en: "Full name *" },
  "contact.phone": { es: "Teléfono *", en: "Phone *" },
  "contact.service": { es: "Servicio de interés", en: "Service of interest" },
  "contact.morning": { es: "Mañana", en: "Morning" },
  "contact.afternoon": { es: "Tarde", en: "Afternoon" },
  "contact.message": { es: "Mensaje opcional", en: "Optional message" },
  "contact.submit": { es: "Reservar Mi Cita Gratuita", en: "Book My Free Appointment" },
  "contact.call": { es: "O llámanos directamente:", en: "Or call us directly:" },
  "contact.thanks": { es: "¡Gracias! Hemos recibido tu solicitud. Te contactaremos pronto.", en: "Thank you! We've received your request. We'll contact you soon." },

  // FAQ
  "faq.title": { es: "Preguntas Frecuentes", en: "Frequently Asked Questions" },
  "faq.q1": { es: "¿La primera consulta es gratuita?", en: "Is the first consultation free?" },
  "faq.a1": { es: "Sí, la primera visita incluye revisión completa, diagnóstico y radiografía panorámica sin coste. Te daremos un plan de tratamiento personalizado.", en: "Yes, the first visit includes a complete checkup, diagnosis and panoramic X-ray at no cost. We'll give you a personalized treatment plan." },
  "faq.q2": { es: "¿Cuánto dura un tratamiento de Invisalign?", en: "How long does an Invisalign treatment take?" },
  "faq.a2": { es: "Depende de cada caso, pero generalmente entre 6 y 18 meses. En la primera visita gratuita te damos un tiempo estimado exacto.", en: "It depends on each case, but generally between 6 and 18 months. In the free first visit we give you an exact estimated time." },
  "faq.q3": { es: "¿Duele ponerse un implante?", en: "Does getting an implant hurt?" },
  "faq.a3": { es: "No. Se realiza con anestesia local y la mayoría de pacientes describen la experiencia como menos molesta que una extracción. Además, ofrecemos sedación consciente para pacientes con ansiedad.", en: "No. It's done with local anesthesia and most patients describe the experience as less bothersome than an extraction. We also offer conscious sedation for anxious patients." },
  "faq.q4": { es: "¿Ofrecéis financiación?", en: "Do you offer financing?" },
  "faq.a4": { es: "Sí, ofrecemos financiación de hasta 24 meses sin intereses para tratamientos superiores a 500€.", en: "Yes, we offer financing up to 24 months interest-free for treatments over €500." },
  "faq.q5": { es: "¿Aceptáis mi seguro dental?", en: "Do you accept my dental insurance?" },
  "faq.a5": { es: "Trabajamos con Sanitas, Adeslas, Mapfre Salud y DKV. Si tienes otro seguro, consúltanos y te informamos.", en: "We work with Sanitas, Adeslas, Mapfre Salud and DKV. If you have another insurer, ask us and we'll let you know." },
  "faq.q6": { es: "¿Puedo agendar cita online?", en: "Can I book an appointment online?" },
  "faq.a6": { es: "Sí, puedes agendar directamente desde nuestra web, por teléfono, o por WhatsApp. Nuestro asistente te ayudará a encontrar el mejor horario.", en: "Yes, you can book directly from our website, by phone, or by WhatsApp. Our assistant will help you find the best time." },
  "faq.q7": { es: "¿Qué hago si tengo una urgencia dental fuera de horario?", en: "What do I do if I have a dental emergency outside office hours?" },
  "faq.a7": { es: "Disponemos de un teléfono de urgencias 24h para pacientes de la clínica.", en: "We have a 24h emergency phone for clinic patients." },
  "faq.q8": { es: "¿Cuánto tarda un blanqueamiento?", en: "How long does a whitening take?" },
  "faq.a8": { es: "El blanqueamiento en clínica se realiza en una sola sesión de aproximadamente 1 hora. Los resultados son inmediatos.", en: "In-clinic whitening is done in a single session of approximately 1 hour. Results are immediate." },

  // Final CTA
  "cta.title": { es: "¿Listo Para Transformar Tu Sonrisa?", en: "Ready to Transform Your Smile?" },
  "cta.subtitle": { es: "Reserva hoy tu primera consulta gratuita y da el primer paso hacia la sonrisa que mereces.", en: "Book your free first consultation today and take the first step towards the smile you deserve." },
  "cta.button": { es: "Reservar Consulta Gratuita", en: "Book Free Consultation" },
  "cta.patients": { es: "Pacientes", en: "Patients" },
  "cta.experience": { es: "Años de experiencia", en: "Years of experience" },
  "cta.treatments": { es: "Tratamientos realizados", en: "Treatments completed" },

  // Footer
  "footer.desc": { es: "Clínica dental premium en el corazón de Madrid. Tu sonrisa, nuestra pasión.", en: "Premium dental clinic in the heart of Madrid. Your smile, our passion." },
  "footer.contact": { es: "Contacto", en: "Contact" },
  "footer.schedule": { es: "Horario", en: "Schedule" },
  "footer.legal": { es: "Legal", en: "Legal" },
  "footer.privacy": { es: "Política de Privacidad", en: "Privacy Policy" },
  "footer.terms": { es: "Aviso Legal", en: "Legal Notice" },
  "footer.cookies": { es: "Política de Cookies", en: "Cookie Policy" },
  "footer.weekdays": { es: "Lunes - Viernes: 9:00 - 20:00", en: "Monday - Friday: 9:00 - 20:00" },
  "footer.saturday": { es: "Sábado: 10:00 - 14:00", en: "Saturday: 10:00 - 14:00" },
  "footer.sunday": { es: "Domingo: Cerrado", en: "Sunday: Closed" },
  "footer.copyright": { es: "© 2026 Clínica Dental Sonríe+. Todos los derechos reservados.", en: "© 2026 Clínica Dental Sonríe+. All rights reserved." },

  // Chat
  "chat.title": { es: "Asistente Sonríe+", en: "Sonríe+ Assistant" },
  "chat.subtitle": { es: "Resolvemos tus dudas al instante", en: "We answer your questions instantly" },
  "chat.placeholder": { es: "Escribe tu consulta…", en: "Type your question…" },
  "chat.welcome": { es: "Hola, soy el asistente virtual de Sonríe+. Estoy aquí para ayudarte con información sobre tratamientos, implantes, estética dental o reservas. ¿En qué puedo ayudarte?", en: "Hi, I'm the Sonríe+ virtual assistant. I'm here to help you with information about treatments, implants, dental aesthetics or appointments. How can I help you?" },
  "chat.error": { es: "Ha habido un problema al procesar tu mensaje. Por favor, inténtalo de nuevo en unos segundos.", en: "There was a problem processing your message. Please try again in a few seconds." },
  "chat.fallback": { es: "Gracias por tu mensaje. En breve podremos ayudarte con más información.", en: "Thank you for your message. We'll be able to help you with more information shortly." },
  "chat.typing": { es: "Escribiendo…", en: "Typing…" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("es");
  const t = (key: string) => translations[key]?.[lang] ?? key;
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};

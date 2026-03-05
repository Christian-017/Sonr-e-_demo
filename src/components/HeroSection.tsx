import { motion } from "framer-motion";
import { Calendar, ChevronDown, Star } from "lucide-react";
import heroImage from "@/assets/hero-smile.jpg";

const HeroSection = () => (
  <section className="relative min-h-screen flex flex-col justify-center pt-20 pb-12 px-4 md:px-8 overflow-hidden">
    <div className="container mx-auto max-w-7xl">
      {/* Hero Card with Image */}
      <div className="relative rounded-3xl overflow-hidden shadow-2xl">
        <img
          src={heroImage}
          alt="Sonrisa perfecta - Clínica Dental Sonríe+"
          className="w-full h-[50vh] md:h-[65vh] object-cover object-center"
          loading="eager"
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />

        {/* Floating badge - Implantes digitales */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="absolute top-6 left-6 md:top-10 md:left-10 glass rounded-2xl px-4 py-3 flex items-center gap-3"
        >
          <span className="text-2xl">🦷</span>
          <div>
            <p className="text-xs font-semibold text-foreground">Sistema de</p>
            <p className="text-xs font-semibold text-foreground">Implantes Digitales</p>
          </div>
        </motion.div>

        {/* Reviews badge */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute top-6 right-6 md:top-10 md:right-10 glass rounded-2xl px-4 py-3 flex items-center gap-3"
        >
          <div className="flex -space-x-2">
            {["🧑‍⚕️", "👩‍⚕️", "👨‍⚕️"].map((e, i) => (
              <span key={i} className="w-8 h-8 rounded-full bg-peach flex items-center justify-center text-sm border-2 border-card">{e}</span>
            ))}
          </div>
          <div>
            <p className="text-xs font-bold text-foreground">2,500+</p>
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-gold text-gold" />
              ))}
              <span className="text-[10px] text-muted-foreground ml-1">Reseñas</span>
            </div>
          </div>
        </motion.div>

        {/* Bottom text overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-display font-bold text-card leading-[1.1] max-w-4xl"
          >
            Tu Sonrisa Perfecta
            <br />
            <span className="text-gold-light">Comienza Aquí</span>
          </motion.h1>
        </div>
      </div>

      {/* Below hero card */}
      <div className="mt-8 md:mt-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed"
        >
          Clínica dental premium en el corazón de Madrid. Tecnología de vanguardia, trato personalizado y resultados que hablan por sí solos.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            <Calendar className="h-4 w-4" />
            Reserva tu Consulta Gratis
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-foreground/5 transition-colors"
          >
            Conoce Nuestros Servicios
          </a>
        </motion.div>
      </div>
    </div>

    {/* Scroll indicator */}
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute bottom-6 left-1/2 -translate-x-1/2"
    >
      <ChevronDown className="h-6 w-6 text-muted-foreground" />
    </motion.div>
  </section>
);

export default HeroSection;

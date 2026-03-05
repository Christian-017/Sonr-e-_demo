import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => (
  <motion.a
    href="https://wa.me/34910123456?text=Hola,%20me%20gustaría%20reservar%20una%20cita"
    target="_blank"
    rel="noopener noreferrer"
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    transition={{ delay: 2, type: "spring", stiffness: 200 }}
    className="fixed bottom-6 right-6 z-50 group"
    aria-label="Contactar por WhatsApp"
  >
    <div className="relative w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow animate-pulse-soft">
      <MessageCircle className="h-7 w-7 text-card" />
    </div>
    <span className="absolute bottom-full right-0 mb-2 bg-foreground text-primary-foreground text-xs font-medium px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
      ¿Hablamos? Escríbenos por WhatsApp
    </span>
  </motion.a>
);

export default WhatsAppButton;

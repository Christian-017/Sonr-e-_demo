import { useState, useRef, useEffect, useCallback, ChangeEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const WEBHOOK_URL = "https://n8n.srv881242.hstgr.cloud/webhook/chat-sonrie";
const TIMEOUT_MS = 90_000;

const WELCOME_MESSAGE =
  "¡Hola! Bienvenido a la clínica estética Natural Clinic. Soy Sara, tu recepcionista virtual. Para poder ayudarte, ¿me podrías otorgar tu nombre completo y número de teléfono, por favor?";

const ERROR_TIMEOUT =
  "Disculpa, estoy teniendo un problema técnico. Por favor, inténtalo de nuevo en unos segundos.";

const ERROR_NETWORK =
  "Parece que hay un problema de conexión. Verifica tu internet e inténtalo de nuevo.";

const SARA_AVATAR = "/images/sofia-avatar.jpg";

// Design tokens — Natural Clinic brand
const C_GREEN         = "#6aa04a";   // brand green (send button, focus, typing dots)
const C_GREEN_HOVER   = "#5a9040";   // darker green hover
const C_HEADER_GRAD   = "linear-gradient(180deg, #7ab55a 0%, #5a9040 100%)"; // header gradient
const C_USER_BUBBLE   = "#48a3ff";   // user message bubble
const C_USER_TEXT     = "#0f2040";   // navy text on blue bubble (WCAG ~7:1)
const C_BADGE_DOT     = "#f0c060";   // gold — visible & premium on green header
const C_BTN_SHADOW    = "0 4px 16px rgba(90,144,64,0.35), 0 2px 6px rgba(15,15,15,0.18)";
const C_BOT_BG        = "#f5f5f3";   // warm off-white for bot bubbles
const C_AREA_BG       = "#fafaf9";   // messages area background
const C_BORDER        = "#e5e5e3";   // warm neutral border

const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const initialized = useRef(false);
  const sessionId = useRef<string>(crypto.randomUUID());

  useEffect(() => {
    if (open && !initialized.current) {
      initialized.current = true;
      setMessages([{ id: "welcome", role: "assistant", content: WELCOME_MESSAGE }]);
    }
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const sendMessage = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;

    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "user", content: text }]);
    setInput("");
    if (inputRef.current) inputRef.current.style.height = "auto";
    setLoading(true);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "sendMessage", chatInput: text, sessionId: sessionId.current }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      const data = await res.json();
      const reply = data?.output ?? ERROR_TIMEOUT;
      setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "assistant", content: reply }]);
    } catch (err: unknown) {
      clearTimeout(timeoutId);
      const isTimeout = err instanceof Error && err.name === "AbortError";
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "assistant", content: isTimeout ? ERROR_TIMEOUT : ERROR_NETWORK },
      ]);
    } finally {
      setLoading(false);
    }
  }, [input, loading]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${Math.min(e.target.scrollHeight, 96)}px`;
  };

  return (
    <>
      {/* Floating button */}
      <div className="fixed bottom-6 right-6 z-50">
        {/* Pulse ring — only when closed to draw attention */}
        {!open && (
          <span
            className="absolute inset-0 rounded-full animate-ping opacity-20"
            style={{ backgroundColor: C_GREEN }}
          />
        )}
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          onClick={() => setOpen(!open)}
          className="relative w-14 h-14 rounded-full text-white flex items-center justify-center"
          style={{
            backgroundColor: C_GREEN,
            boxShadow: C_BTN_SHADOW,
          }}
          aria-label={open ? "Cerrar chat" : "Abrir chat"}
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                <X className="h-5 w-5" />
              </motion.span>
            ) : (
              <motion.span
                key="chat"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                <MessageCircle className="h-5 w-5" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] max-w-[380px] rounded-2xl overflow-hidden flex flex-col"
            style={{
              maxHeight: "min(540px, calc(100dvh - 140px))",
              background: "#ffffff",
              border: `1px solid ${C_BORDER}`,
              boxShadow: `0 24px 64px -12px rgba(15,15,15,0.20), 0 8px 24px -4px rgba(15,15,15,0.10)`,
            }}
          >
            {/* Header */}
            <div
              className="px-4 py-3 flex items-center justify-between flex-shrink-0"
              style={{ background: C_HEADER_GRAD }}
            >
              <div className="flex items-center gap-3">
                {/* Avatar with online badge */}
                <div className="relative flex-shrink-0">
                  <img
                    src={SARA_AVATAR}
                    alt="Sara, recepcionista virtual de Natural Clinic"
                    className="w-9 h-9 rounded-full object-cover"
                    style={{ border: "2px solid rgba(255,255,255,0.22)" }}
                  />
                  <span
                    className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full"
                    style={{
                      backgroundColor: C_BADGE_DOT,
                      border: "2px solid rgba(255,255,255,0.5)",
                    }}
                  />
                </div>
                <div>
                  <h3
                    className="font-semibold text-sm text-white leading-tight"
                    style={{ letterSpacing: "-0.01em" }}
                  >
                    Sara — Natural Clinic
                  </h3>
                  <p className="text-[11px] text-white/55 mt-0.5 font-medium tracking-wide">
                    En línea · Respuesta inmediata
                  </p>
                </div>
              </div>
              <motion.button
                whileHover={{ backgroundColor: "rgba(255,255,255,0.10)" }}
                whileTap={{ scale: 0.90 }}
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-colors"
                aria-label="Cerrar chat"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto overflow-x-hidden px-4 py-4 space-y-3 min-h-0"
              style={{ background: C_AREA_BG }}
            >
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 480, damping: 36 }}
                    className={`flex items-end gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {msg.role === "assistant" && (
                      <img
                        src={SARA_AVATAR}
                        alt="Sara"
                        className="w-7 h-7 rounded-full object-cover flex-shrink-0 mb-0.5"
                      />
                    )}
                    <div
                      className={`max-w-[78%] px-3.5 py-2.5 text-sm leading-relaxed break-words ${
                        msg.role === "user"
                          ? "rounded-2xl rounded-br-sm"
                          : "rounded-2xl rounded-bl-sm whitespace-pre-wrap"
                      }`}
                      style={
                        msg.role === "user"
                          ? { backgroundColor: C_USER_BUBBLE, color: C_USER_TEXT }
                          : { backgroundColor: C_BOT_BG, color: "#1a1a1a" }
                      }
                    >
                      {msg.content}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing indicator */}
              <AnimatePresence>
                {loading && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ type: "spring", stiffness: 480, damping: 36 }}
                    className="flex items-end gap-2 justify-start"
                  >
                    <img
                      src={SARA_AVATAR}
                      alt="Sara"
                      className="w-7 h-7 rounded-full object-cover flex-shrink-0 mb-0.5"
                    />
                    <div
                      className="rounded-2xl rounded-bl-sm px-4 py-3"
                      style={{ backgroundColor: C_BOT_BG }}
                    >
                      <span className="flex items-center gap-2">
                        <span className="flex gap-1">
                          {[0, 150, 300].map((delay) => (
                            <span
                              key={delay}
                              className="w-1.5 h-1.5 rounded-full animate-bounce"
                              style={{ backgroundColor: C_GREEN, animationDelay: `${delay}ms` }}
                            />
                          ))}
                        </span>
                        <span
                          className="text-[11px] font-medium"
                          style={{ color: "#8a8a8a" }}
                        >
                          Sara está escribiendo…
                        </span>
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Powered by */}
            <div
              className="px-4 py-1.5 flex-shrink-0"
              style={{ background: C_AREA_BG, borderTop: `1px solid ${C_BORDER}` }}
            >
              <p
                className="text-center font-medium"
                style={{ fontSize: "10px", color: "#b8b8b8", letterSpacing: "0.05em" }}
              >
                Powered by <span style={{ color: "#1c5d99" }}>Synecta</span>
              </p>
            </div>

            {/* Input */}
            <div
              className="px-4 py-3 flex items-end gap-2 flex-shrink-0"
              style={{ background: "#ffffff", borderTop: `1px solid ${C_BORDER}` }}
            >
              <textarea
                ref={inputRef}
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="Escribe tu consulta..."
                rows={1}
                className="flex-1 rounded-xl px-3.5 py-2.5 text-sm leading-relaxed min-w-0 resize-none overflow-y-auto focus:outline-none transition-all duration-200"
                style={{
                  maxHeight: "96px",
                  background: C_BOT_BG,
                  border: `1.5px solid ${C_BORDER}`,
                  color: "#0f0f0f",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = C_GREEN;
                  e.target.style.boxShadow = `0 0 0 3px ${C_GREEN}1f`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = C_BORDER;
                  e.target.style.boxShadow = "none";
                }}
                disabled={loading}
              />
              <motion.button
                whileHover={{ scale: 1.06, backgroundColor: C_GREEN_HOVER }}
                whileTap={{ scale: 0.91 }}
                onClick={sendMessage}
                disabled={!input.trim() || loading}
                className="w-10 h-10 rounded-xl text-white flex items-center justify-center flex-shrink-0 disabled:opacity-35 transition-colors"
                style={{ backgroundColor: C_GREEN }}
                aria-label="Enviar mensaje"
              >
                <Send className="h-4 w-4" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatWidget;

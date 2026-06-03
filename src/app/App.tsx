import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ConstellationMap } from "./components/ConstellationMap";
import { DesabafoForm } from "./components/DesabafoForm";

interface Message {
  id: string;
  text: string;
  lat: number;
  lng: number;
  timestamp: Date;
  sentiment: string;
}

// Mock de mensagens existentes
const mockMessages: Message[] = [
  { id: "1", text: "Me sinto sozinho mesmo cercado de pessoas", lat: -23.550520, lng: -46.633308, timestamp: new Date(), sentiment: "lonely" },
  { id: "2", text: "A ansiedade não me deixa dormir", lat: -23.551520, lng: -46.634308, timestamp: new Date(), sentiment: "anxious" },
  { id: "3", text: "Tudo parece muito pesado hoje", lat: -23.550820, lng: -46.633608, timestamp: new Date(), sentiment: "overwhelmed" },
  { id: "4", text: "Não aguento mais essa rotina", lat: -23.552020, lng: -46.635108, timestamp: new Date(), sentiment: "tired" },
  { id: "5", text: "Me sinto incompreendido", lat: -23.551220, lng: -46.633908, timestamp: new Date(), sentiment: "lonely" },
  { id: "6", text: "A solidão dói", lat: -23.550920, lng: -46.634508, timestamp: new Date(), sentiment: "sad" },
  { id: "7", text: "Preciso de um descanso que nunca chega", lat: -23.551820, lng: -46.634808, timestamp: new Date(), sentiment: "tired" },
  { id: "8", text: "Me sinto perdido", lat: -23.550320, lng: -46.633508, timestamp: new Date(), sentiment: "sad" },
];

export default function App() {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | undefined>();
  const [showForm, setShowForm] = useState(false);
  const [viewMode, setViewMode] = useState<"constellation" | "form">("constellation");

  useEffect(() => {
    // Simula geolocalização
    setUserLocation({ lat: -23.550520, lng: -46.633308 });
  }, []);

  const handleSubmit = (text: string, sentiment: string) => {
    if (!userLocation) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      lat: userLocation.lat + (Math.random() - 0.5) * 0.002,
      lng: userLocation.lng + (Math.random() - 0.5) * 0.002,
      timestamp: new Date(),
      sentiment,
    };

    setMessages(prev => [...prev, newMessage]);
    setViewMode("constellation");

    // Feedback visual ao usuário
    setTimeout(() => {
      setShowForm(false);
    }, 500);
  };

  return (
    <div className="size-full flex flex-col bg-gradient-to-b from-[#0a0118] to-[#1a0b2e]">
      {/* Header */}
      <motion.header
        className="flex-shrink-0 px-6 py-6 border-b border-white/10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl text-white">Rigby</h1>
          <p className="text-white/50 text-sm mt-1">
            Você não está sozinho(a). Veja quem sente o mesmo.
          </p>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {viewMode === "constellation" ? (
            <motion.div
              key="constellation"
              className="size-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ConstellationMap messages={messages} userLocation={userLocation} />
            </motion.div>
          ) : (
            <motion.div
              key="form"
              className="size-full flex items-center justify-center overflow-y-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <DesabafoForm onSubmit={handleSubmit} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer com botão de ação */}
      <motion.footer
        className="flex-shrink-0 px-6 py-4 border-t border-white/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="max-w-6xl mx-auto flex justify-center">
          <motion.button
            onClick={() => setViewMode(viewMode === "constellation" ? "form" : "constellation")}
            className="px-6 py-3 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/15 transition-all"
            whileTap={{ scale: 0.98 }}
          >
            {viewMode === "constellation" ? "Compartilhar seu sentimento" : "Ver constelações"}
          </motion.button>
        </div>
      </motion.footer>
    </div>
  );
}
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send } from "lucide-react";

interface DesabafoFormProps {
  onSubmit: (text: string, sentiment: string) => void;
}

const sentiments = [
  { id: "anxious", label: "Ansioso(a)" },
  { id: "sad", label: "Triste" },
  { id: "overwhelmed", label: "Sobrecarregado(a)" },
  { id: "lonely", label: "Sozinho(a)" },
  { id: "tired", label: "Cansado(a)" },
];

export function DesabafoForm({ onSubmit }: DesabafoFormProps) {
  const [text, setText] = useState("");
  const [selectedSentiment, setSelectedSentiment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!text.trim() || !selectedSentiment) return;

    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1000));

    onSubmit(text, selectedSentiment);
    setText("");
    setSelectedSentiment("");
    setIsSubmitting(false);
  };

  return (
    <motion.div
      className="w-full max-w-md mx-auto p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Como você está se sentindo? */}
        <div className="space-y-3">
          <label className="block text-white/80 text-sm">
            Como você está se sentindo?
          </label>
          <div className="flex flex-wrap gap-2">
            {sentiments.map(sentiment => (
              <motion.button
                key={sentiment.id}
                type="button"
                onClick={() => setSelectedSentiment(sentiment.id)}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  selectedSentiment === sentiment.id
                    ? 'bg-white/20 text-white border border-white/40'
                    : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                {sentiment.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Campo de texto */}
        <div className="space-y-2">
          <label htmlFor="desabafo" className="block text-white/80 text-sm">
            O que você gostaria de compartilhar?
          </label>
          <textarea
            id="desabafo"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Escreva aqui seu desabafo anônimo..."
            className="w-full h-32 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 resize-none"
            maxLength={280}
          />
          <p className="text-white/40 text-xs text-right">
            {text.length}/280
          </p>
        </div>

        {/* Botão de envio */}
        <motion.button
          type="submit"
          disabled={!text.trim() || !selectedSentiment || isSubmitting}
          className="w-full px-6 py-3 bg-white/10 border border-white/20 rounded-lg text-white flex items-center justify-center gap-2 hover:bg-white/15 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          whileTap={{ scale: 0.98 }}
        >
          <AnimatePresence mode="wait">
            {isSubmitting ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
              />
            ) : (
              <motion.div
                key="send"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                Compartilhar anonimamente
                <Send size={16} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Mensagem de privacidade */}
        <p className="text-white/40 text-xs text-center">
          Seu desabafo é completamente anônimo. Ninguém saberá que foi você.
        </p>
      </form>
    </motion.div>
  );
}

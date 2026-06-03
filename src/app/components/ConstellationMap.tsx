import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface Message {
  id: string;
  text: string;
  lat: number;
  lng: number;
  timestamp: Date;
  sentiment: string;
}

interface ConstellationMapProps {
  messages: Message[];
  userLocation?: { lat: number; lng: number };
}

export function ConstellationMap({ messages, userLocation }: ConstellationMapProps) {
  const [connections, setConnections] = useState<Array<[Message, Message]>>([]);

  useEffect(() => {
    // Conecta mensagens com sentimentos similares em proximidade
    const newConnections: Array<[Message, Message]> = [];

    messages.forEach((msg1, i) => {
      messages.slice(i + 1).forEach(msg2 => {
        // Calcula distância aproximada
        const distance = Math.sqrt(
          Math.pow(msg1.lat - msg2.lat, 2) + Math.pow(msg1.lng - msg2.lng, 2)
        );

        // Conecta se estão próximos e têm sentimento similar
        if (distance < 0.1 && msg1.sentiment === msg2.sentiment) {
          newConnections.push([msg1, msg2]);
        }
      });
    });

    setConnections(newConnections);
  }, [messages]);

  // Normaliza coordenadas para viewport (0-100%)
  const normalizeCoord = (lat: number, lng: number) => {
    const latRange = [messages.reduce((min, m) => Math.min(min, m.lat), userLocation?.lat || 0) - 0.05,
                      messages.reduce((max, m) => Math.max(max, m.lat), userLocation?.lat || 0) + 0.05];
    const lngRange = [messages.reduce((min, m) => Math.min(min, m.lng), userLocation?.lng || 0) - 0.05,
                      messages.reduce((max, m) => Math.max(max, m.lng), userLocation?.lng || 0) + 0.05];

    const x = ((lng - lngRange[0]) / (lngRange[1] - lngRange[0])) * 100;
    const y = ((lat - latRange[0]) / (latRange[1] - latRange[0])) * 100;

    return { x, y };
  };

  const getSentimentColor = (sentiment: string) => {
    const colors: Record<string, string> = {
      anxious: "#9b87f5",
      sad: "#6e8efb",
      overwhelmed: "#a777e3",
      lonely: "#8b5cf6",
      tired: "#7c3aed",
    };
    return colors[sentiment] || "#9b87f5";
  };

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#0a0118] to-[#1a0b2e] overflow-hidden">
      <svg className="absolute inset-0 w-full h-full">
        {/* Linhas de conexão */}
        {connections.map(([msg1, msg2], idx) => {
          const pos1 = normalizeCoord(msg1.lat, msg1.lng);
          const pos2 = normalizeCoord(msg2.lat, msg2.lng);

          return (
            <motion.line
              key={`connection-${idx}`}
              x1={`${pos1.x}%`}
              y1={`${pos1.y}%`}
              x2={`${pos2.x}%`}
              y2={`${pos2.y}%`}
              stroke={getSentimentColor(msg1.sentiment)}
              strokeWidth="1"
              opacity="0.3"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.3 }}
              transition={{ duration: 1.5, delay: idx * 0.1 }}
            />
          );
        })}
      </svg>

      {/* Pontos de mensagens */}
      {messages.map((msg, idx) => {
        const pos = normalizeCoord(msg.lat, msg.lng);
        const isUserMsg = userLocation &&
          Math.abs(msg.lat - userLocation.lat) < 0.001 &&
          Math.abs(msg.lng - userLocation.lng) < 0.001;

        return (
          <motion.div
            key={msg.id}
            className="absolute"
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <motion.div
              className={`rounded-full ${isUserMsg ? 'w-3 h-3' : 'w-2 h-2'}`}
              style={{
                backgroundColor: getSentimentColor(msg.sentiment),
                boxShadow: `0 0 ${isUserMsg ? '20px' : '10px'} ${getSentimentColor(msg.sentiment)}80`
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.8, 1, 0.8]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: idx * 0.2
              }}
            />
          </motion.div>
        );
      })}

      {/* Contador de conexões */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <p className="text-white/60 text-sm">
          {connections.length > 0 ? (
            <>
              <span className="text-white/90 font-medium">{connections.length}</span> {connections.length === 1 ? 'pessoa' : 'pessoas'} sentindo o mesmo
            </>
          ) : (
            'Seja a primeira pessoa a compartilhar'
          )}
        </p>
      </motion.div>
    </div>
  );
}

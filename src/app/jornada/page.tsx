"use client";

import { useState } from "react";
import Image from "next/image";

const journey = [
  {
    id: 1,
    title: "Diagnóstico Inteligente",
    status: "concluido",
    progress: 100,
    description:
      "Mapeamento emocional, comportamental e estratégico que define sua base dentro do sistema.",
  },
  {
    id: 2,
    title: "Autoconhecimento Profundo",
    status: "ativo",
    progress: 45,
    description:
      "Consciência emocional, clareza interna e reorganização da identidade feminina.",
  },
  {
    id: 3,
    title: "Estratégia Pessoal",
    status: "bloqueado",
    progress: 0,
    description:
      "Direcionamento prático, tomada de decisões e estrutura de ação.",
  },
  {
    id: 4,
    title: "Execução & Alta Performance",
    status: "bloqueado",
    progress: 0,
    description:
      "Aplicação no mundo real com foco, equilíbrio e resultados sustentáveis.",
  },
];

export default function Jornada() {
  const [active, setActive] = useState(1);

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "120px 72px 80px",
        position: "relative",
      }}
    >
      {/* FUNDO FUTURISTA */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at top, rgba(244,197,106,0.12), transparent 45%)",
          pointerEvents: "none",
        }}
      />

      {/* HEADER DA PÁGINA */}
      <div style={{ marginBottom: 64, position: "relative" }}>
        <h1
          style={{
            fontFamily: "Sora, sans-serif",
            fontSize: 44,
            marginBottom: 12,
          }}
        >
          Sua Jornada
        </h1>
        <p style={{ fontSize: 18, color: "rgba(255,255,255,0.75)" }}>
          Um sistema vivo de evolução feminina guiado por consciência e
          tecnologia.
        </p>
      </div>

      {/* GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "420px 1fr",
          gap: 56,
          position: "relative",
        }}
      >
        {/* TIMELINE TECNOLÓGICA */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          {journey.map((item, index) => {
            const isActive = index === active;
            const isLocked = item.status === "bloqueado";

            return (
              <div
                key={item.id}
                onClick={() => !isLocked && setActive(index)}
                style={{
                  padding: 22,
                  borderRadius: 20,
                  border: "1px solid var(--border)",
                  background: isActive
                    ? "linear-gradient(135deg, rgba(244,197,106,0.2), rgba(244,197,106,0.05))"
                    : "rgba(255,255,255,0.03)",
                  cursor: isLocked ? "not-allowed" : "pointer",
                  boxShadow: isActive
                    ? "0 0 32px var(--gold-soft)"
                    : "none",
                  transition: "0.35s ease",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 12,
                  }}
                >
                  <strong
                    style={{
                      color: isLocked
                        ? "rgba(255,255,255,0.35)"
                        : isActive
                        ? "var(--gold)"
                        : "rgba(255,255,255,0.8)",
                    }}
                  >
                    {item.title}
                  </strong>

                  <span
                    style={{
                      fontSize: 12,
                      color:
                        item.status === "concluido"
                          ? "var(--gold)"
                          : item.status === "ativo"
                          ? "rgba(255,255,255,0.8)"
                          : "rgba(255,255,255,0.3)",
                    }}
                  >
                    {item.status.toUpperCase()}
                  </span>
                </div>

                {/* PROGRESS */}
                <div
                  style={{
                    height: 6,
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.08)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${item.progress}%`,
                      height: "100%",
                      background:
                        "linear-gradient(90deg, var(--gold), #ffd98a)",
                      transition: "0.4s ease",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* PAINEL PRINCIPAL */}
        <div
          style={{
            padding: 48,
            borderRadius: 32,
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02))",
            border: "1px solid var(--border)",
            backdropFilter: "blur(18px)",
            animation: "fadeIn 0.4s ease",
          }}
        >
          <Image
            src="/logo.png"
            alt="Logo"
            width={64}
            height={64}
            style={{ marginBottom: 24 }}
          />

          <h2
            style={{
              fontFamily: "Sora, sans-serif",
              fontSize: 34,
              marginBottom: 16,
            }}
          >
            {journey[active].title}
          </h2>

          <p
            style={{
              fontSize: 18,
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.8)",
              marginBottom: 36,
            }}
          >
            {journey[active].description}
          </p>

          {/* AÇÕES */}
          <div style={{ display: "flex", gap: 16 }}>
            <button
              style={primaryButton}
              onMouseOver={(e) =>
                (e.currentTarget.style.boxShadow =
                  "0 0 36px var(--gold-glow)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.boxShadow = "none")
              }
            >
              Continuar Etapa
            </button>

            <button style={secondaryButton}>Ver Detalhes</button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  );
}

const primaryButton: React.CSSProperties = {
  padding: "14px 36px",
  borderRadius: 999,
  border: "none",
  fontWeight: 800,
  fontSize: 15,
  cursor: "pointer",
  background: "linear-gradient(135deg, var(--gold), #ffd98a)",
  color: "#000",
  transition: "0.3s ease",
};

const secondaryButton: React.CSSProperties = {
  padding: "14px 30px",
  borderRadius: 999,
  border: "1px solid var(--border)",
  background: "transparent",
  color: "rgba(255,255,255,0.8)",
  fontWeight: 600,
  cursor: "pointer",
};

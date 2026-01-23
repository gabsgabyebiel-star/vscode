"use client";

import Link from "next/link";

const exercicios = [
  {
    id: 1,
    title: "Mapeamento Emocional",
    description:
      "Identifique padrões emocionais e como eles influenciam suas decisões.",
    status: "ativo",
  },
  {
    id: 2,
    title: "Clareza de Intenção",
    description:
      "Defina com precisão o que você quer construir neste momento da sua vida.",
    status: "bloqueado",
  },
  {
    id: 3,
    title: "Arquitetura de Decisão",
    description:
      "Aprenda a tomar decisões com menos ruído emocional.",
    status: "bloqueado",
  },
];

export default function Exercicios() {
  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "120px 72px 80px",
        position: "relative",
      }}
    >
      {/* FUNDO */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at top, rgba(244,197,106,0.12), transparent 45%)",
          pointerEvents: "none",
        }}
      />

      {/* HEADER */}
      <header style={{ marginBottom: 64 }}>
        <h1 style={title}>Central de Missões</h1>
        <p style={subtitle}>
          Cada exercício desbloqueia um novo nível de consciência.
        </p>
      </header>

      {/* LISTA */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 32,
        }}
      >
        {exercicios.map((ex) => (
          <div key={ex.id} style={card}>
            <span style={badge(ex.status)}>
              {ex.status === "ativo" ? "Disponível" : "Bloqueado"}
            </span>

            <h3 style={cardTitle}>{ex.title}</h3>
            <p style={cardText}>{ex.description}</p>

            {ex.status === "ativo" ? (
              <Link href="/exercicios/1">
                <button style={primaryButton}>
                  Iniciar Missão
                </button>
              </Link>
            ) : (
              <button style={lockedButton} disabled>
                Desbloqueie exercícios anteriores
              </button>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}

/* STYLES */

const title: React.CSSProperties = {
  fontFamily: "Sora, sans-serif",
  fontSize: 46,
  marginBottom: 10,
};

const subtitle: React.CSSProperties = {
  fontSize: 18,
  color: "rgba(255,255,255,0.75)",
};

const card: React.CSSProperties = {
  padding: 32,
  borderRadius: 28,
  background:
    "linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02))",
  border: "1px solid var(--border)",
  backdropFilter: "blur(18px)",
  display: "flex",
  flexDirection: "column",
  gap: 16,
};

const cardTitle: React.CSSProperties = {
  fontFamily: "Sora, sans-serif",
  fontSize: 22,
};

const cardText: React.CSSProperties = {
  fontSize: 15,
  lineHeight: 1.6,
  color: "rgba(255,255,255,0.75)",
};

const badge = (status: string): React.CSSProperties => ({
  alignSelf: "flex-start",
  padding: "6px 14px",
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 700,
  background:
    status === "ativo"
      ? "rgba(244,197,106,0.15)"
      : "rgba(255,255,255,0.08)",
  color:
    status === "ativo"
      ? "var(--gold)"
      : "rgba(255,255,255,0.45)",
});

const primaryButton: React.CSSProperties = {
  marginTop: "auto",
  padding: "14px",
  borderRadius: 999,
  border: "none",
  fontWeight: 800,
  fontSize: 14,
  cursor: "pointer",
  background: "linear-gradient(135deg, var(--gold), #ffd98a)",
  color: "#000",
};

const lockedButton: React.CSSProperties = {
  marginTop: "auto",
  padding: "14px",
  borderRadius: 999,
  border: "1px solid rgba(255,255,255,0.2)",
  background: "transparent",
  color: "rgba(255,255,255,0.4)",
  fontSize: 13,
};

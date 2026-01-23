"use client";

import Link from "next/link";

const exercicios = [
  {
    id: 1,
    titulo: "Mapeamento Emocional",
    descricao:
      "Identifique padrões emocionais e aumente sua consciência interna.",
    status: "concluido",
  },
  {
    id: 2,
    titulo: "Clareza de Direção",
    descricao:
      "Defina com clareza onde você está e para onde quer ir.",
    status: "disponivel",
  },
  {
    id: 3,
    titulo: "Estratégia Pessoal",
    descricao:
      "Construa um plano alinhado com seus valores e objetivos.",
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
      {/* HEADER */}
      <div style={{ marginBottom: 56 }}>
        <h1 style={title}>Exercícios da Jornada</h1>
        <p style={subtitle}>
          Cada exercício desbloqueia um novo nível de consciência.
        </p>
      </div>

      {/* GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 32,
        }}
      >
        {exercicios.map((ex) => (
          <div
            key={ex.id}
            style={{
              ...card,
              opacity: ex.status === "bloqueado" ? 0.4 : 1,
            }}
          >
            <span style={tag(ex.status)}>
              {ex.status === "concluido"
                ? "Concluído"
                : ex.status === "disponivel"
                ? "Disponível"
                : "Bloqueado"}
            </span>

            <h3 style={cardTitle}>{ex.titulo}</h3>

            <p style={cardText}>{ex.descricao}</p>

            {ex.status !== "bloqueado" ? (
              <Link href={`/exercicios/${ex.id}`}>
                <button style={button}>
                  {ex.status === "concluido"
                    ? "Revisar"
                    : "Iniciar"}
                </button>
              </Link>
            ) : (
              <button style={{ ...button, opacity: 0.4 }} disabled>
                Bloqueado
              </button>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}

/* STYLES */

const title = {
  fontFamily: "Sora, sans-serif",
  fontSize: 46,
  marginBottom: 10,
};

const subtitle = {
  fontSize: 18,
  opacity: 0.75,
};

const card = {
  padding: 32,
  borderRadius: 26,
  background:
    "linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02))",
  border: "1px solid var(--border)",
  backdropFilter: "blur(16px)",
  display: "flex",
  flexDirection: "column" as const,
  gap: 18,
};

const cardTitle = {
  fontSize: 22,
  fontFamily: "Sora, sans-serif",
};

const cardText = {
  fontSize: 15,
  lineHeight: 1.6,
  opacity: 0.8,
};

const button = {
  marginTop: "auto",
  padding: "14px",
  borderRadius: 999,
  border: "none",
  fontWeight: 800,
  fontSize: 15,
  cursor: "pointer",
  background: "linear-gradient(135deg, var(--gold), #ffd98a)",
  color: "#000",
};

const tag = (status: string) => ({
  alignSelf: "flex-start",
  padding: "6px 14px",
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 700,
  background:
    status === "concluido"
      ? "rgba(34,197,94,0.15)"
      : status === "disponivel"
      ? "rgba(244,197,106,0.2)"
      : "rgba(255,255,255,0.1)",
  color:
    status === "concluido"
      ? "#22c55e"
      : status === "disponivel"
      ? "var(--gold)"
      : "rgba(255,255,255,0.6)",
});

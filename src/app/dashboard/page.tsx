"use client";

import Image from "next/image";
import Link from "next/link";

export default function Dashboard() {
  const missao1Concluida = true; // futuramente isso vem do backend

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
      <div style={{ marginBottom: 64 }}>
        <h1 style={title}>Dashboard</h1>
        <p style={subtitle}>
          Sua jornada está em movimento. Continue avançando.
        </p>
      </div>

      {/* GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 40,
        }}
      >
        {/* ESQUERDA */}
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {/* STATUS */}
          <div style={glassCard}>
            <h3 style={cardTitle}>Status da Jornada</h3>

            <p style={cardText}>
              Fase atual:{" "}
              <strong style={{ color: "var(--gold)" }}>
                Autoconhecimento Profundo
              </strong>
            </p>

            <div style={{ marginTop: 20 }}>
              <ProgressBar value={missao1Concluida ? 25 : 10} />
              <span style={progressText}>
                {missao1Concluida ? "25%" : "10%"} concluído
              </span>
            </div>
          </div>

          {/* MISSÃO ATUAL */}
          <div style={glassCard}>
            <h3 style={cardTitle}>Missão Atual</h3>

            <p style={cardText}>
              {missao1Concluida
                ? "Missão 01 concluída com sucesso. Sua consciência foi ativada."
                : "Realize o exercício inicial para desbloquear sua jornada."}
            </p>

            <Link href="/exercicios/1">
              <button style={primaryButton}>
                {missao1Concluida
                  ? "Revisar Missão 01"
                  : "Iniciar Missão 01"}
              </button>
            </Link>
          </div>

          {/* MÉTRICAS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
            }}
          >
            <Metric title="Consistência" value="Alta" detail="7 dias ativos" />
            <Metric title="Clareza" value="Nível 3" detail="Em evolução" />
            <Metric title="Decisões" value="12" detail="Últimos dias" />
          </div>
        </div>

        {/* DIREITA */}
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {/* PERFIL */}
          <div style={glassCard}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                marginBottom: 16,
              }}
            >
              <Image src="/logo.png" alt="Logo" width={48} height={48} />
              <div>
                <strong style={{ fontSize: 18 }}>Sua Jornada</strong>
                <p style={{ fontSize: 14, opacity: 0.6 }}>
                  Plataforma Viva
                </p>
              </div>
            </div>

            <p style={cardText}>
              Cada decisão registrada molda sua evolução.
            </p>
          </div>

          {/* LINHA DO TEMPO */}
          <div style={glassCard}>
            <h3 style={cardTitle}>Linha da Jornada</h3>

            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              <TimelineItem active>
                Missão 01 — Mapeamento Emocional
              </TimelineItem>
              <TimelineItem>
                Missão 02 — Clareza de Direção
              </TimelineItem>
              <TimelineItem>
                Missão 03 — Estratégia Pessoal
              </TimelineItem>
              <TimelineItem>
                Missão 04 — Alta Performance
              </TimelineItem>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

/* COMPONENTES */

function ProgressBar({ value }: { value: number }) {
  return (
    <div
      style={{
        height: 8,
        borderRadius: 999,
        background: "rgba(255,255,255,0.08)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${value}%`,
          height: "100%",
          background: "linear-gradient(90deg, var(--gold), #ffd98a)",
        }}
      />
    </div>
  );
}

function Metric({
  title,
  value,
  detail,
}: {
  title: string;
  value: string;
  detail: string;
}) {
  return (
    <div style={glassCard}>
      <span style={{ fontSize: 13, opacity: 0.6 }}>{title}</span>
      <h4 style={{ fontSize: 26, color: "var(--gold)", margin: "8px 0" }}>
        {value}
      </h4>
      <span style={{ fontSize: 13, opacity: 0.6 }}>{detail}</span>
    </div>
  );
}

function TimelineItem({
  children,
  active,
}: {
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <li
      style={{
        padding: "10px 0",
        fontSize: 14,
        color: active ? "var(--gold)" : "rgba(255,255,255,0.45)",
        fontWeight: active ? 600 : 400,
      }}
    >
      {children}
    </li>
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
  color: "rgba(255,255,255,0.75)",
};

const glassCard = {
  padding: 28,
  borderRadius: 24,
  background:
    "linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02))",
  border: "1px solid var(--border)",
  backdropFilter: "blur(16px)",
};

const cardTitle = {
  fontFamily: "Sora, sans-serif",
  fontSize: 22,
  marginBottom: 14,
};

const cardText = {
  fontSize: 16,
  lineHeight: 1.6,
  opacity: 0.85,
};

const progressText = {
  display: "block",
  marginTop: 8,
  fontSize: 13,
  opacity: 0.6,
};

const primaryButton = {
  marginTop: 24,
  padding: "14px 36px",
  borderRadius: 999,
  border: "none",
  fontWeight: 800,
  fontSize: 15,
  cursor: "pointer",
  background: "linear-gradient(135deg, var(--gold), #ffd98a)",
  color: "#000",
};

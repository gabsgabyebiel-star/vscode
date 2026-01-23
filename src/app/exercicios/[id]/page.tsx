"use client";

import { useRouter, useParams } from "next/navigation";
import { useState } from "react";

export default function ExercicioPage() {
  const router = useRouter();
  const params = useParams();
  const [concluido, setConcluido] = useState(false);

  function finalizar() {
    setConcluido(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 2200);
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "120px 24px 80px",
        display: "flex",
        justifyContent: "center",
        position: "relative",
      }}
    >
      {/* FUNDO */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at top, rgba(244,197,106,0.15), transparent 50%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: 720,
          padding: 46,
          borderRadius: 32,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02))",
          border: "1px solid var(--border)",
          backdropFilter: "blur(22px)",
          position: "relative",
        }}
      >
        {!concluido ? (
          <>
            {/* HEADER */}
            <h1 style={title}>
              Exercício {params.id}: Mapeamento Emocional
            </h1>

            <p style={description}>
              Reserve alguns minutos. Responda com honestidade.
              Este exercício é um espelho — não um teste.
            </p>

            {/* BLOCO */}
            <div style={block}>
              <strong style={question}>
                1. O que mais tem ocupado sua mente nos últimos dias?
              </strong>
              <textarea style={textarea} />
            </div>

            <div style={block}>
              <strong style={question}>
                2. Qual emoção aparece com mais frequência?
              </strong>
              <select style={select}>
                <option>Ansiedade</option>
                <option>Clareza</option>
                <option>Medo</option>
                <option>Motivação</option>
                <option>Confusão</option>
              </select>
            </div>

            <div style={block}>
              <strong style={question}>
                3. O que você sente que precisa mudar agora?
              </strong>
              <textarea style={textarea} />
            </div>

            <button
              onClick={finalizar}
              style={primaryButton}
              onMouseOver={(e) =>
                (e.currentTarget.style.boxShadow =
                  "0 0 36px var(--gold-glow)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.boxShadow = "none")
              }
            >
              Concluir Exercício
            </button>
          </>
        ) : (
          /* CONCLUSÃO */
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <h2 style={{ fontSize: 34, marginBottom: 14 }}>
              Missão Concluída ✨
            </h2>
            <p style={{ fontSize: 17, opacity: 0.75 }}>
              Seu progresso foi registrado.  
              Redirecionando para o dashboard...
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

/* STYLES */

const title = {
  fontFamily: "Sora, sans-serif",
  fontSize: 34,
  marginBottom: 16,
};

const description = {
  fontSize: 16,
  lineHeight: 1.7,
  opacity: 0.8,
  marginBottom: 36,
};

const block = {
  marginBottom: 28,
};

const question = {
  display: "block",
  fontSize: 15,
  marginBottom: 10,
};

const textarea = {
  width: "100%",
  minHeight: 100,
  padding: 16,
  borderRadius: 16,
  border: "1px solid rgba(255,255,255,0.18)",
  background: "rgba(10,10,10,0.9)",
  color: "#fff",
  fontSize: 14,
  outline: "none",
};

const select = {
  width: "100%",
  padding: "14px 18px",
  borderRadius: 16,
  border: "1px solid rgba(255,255,255,0.18)",
  background: "rgba(10,10,10,0.9)",
  color: "#fff",
  fontSize: 14,
  outline: "none",
};

const primaryButton = {
  marginTop: 12,
  width: "100%",
  padding: "16px",
  borderRadius: 999,
  border: "none",
  fontWeight: 800,
  fontSize: 16,
  cursor: "pointer",
  background: "linear-gradient(135deg, var(--gold), #ffd98a)",
  color: "#000",
  transition: "0.3s ease",
};

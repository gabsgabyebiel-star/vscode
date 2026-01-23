"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const steps = [
  {
    title: "Bem-vinda à plataforma",
    description:
      "Aqui começa sua jornada de evolução com estratégia, consciência e tecnologia.",
  },
  {
    title: "Seu momento atual",
    description:
      "Queremos entender em que fase da vida você está para personalizar sua experiência.",
  },
  {
    title: "Objetivo principal",
    description:
      "Defina o foco da sua jornada para direcionarmos conteúdos e decisões.",
  },
  {
    title: "Tudo pronto",
    description:
      "Seu ambiente está preparado. Agora é hora de iniciar sua jornada.",
  },
];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const router = useRouter();

  function nextStep() {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      // FINAL DO ONBOARDING → DASHBOARD
      router.push("/dashboard");
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "120px 24px 60px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        background:
          "radial-gradient(circle at top, rgba(244,197,106,0.12), transparent 45%), linear-gradient(180deg, #050505, #000)",
      }}
    >
      {/* FUNDO VIVO */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 30% 10%, rgba(244,197,106,0.18), transparent 40%)",
          animation: "pulse 6s ease-in-out infinite",
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: 520,
          padding: 46,
          borderRadius: 32,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02))",
          border: "1px solid rgba(255,255,255,0.15)",
          backdropFilter: "blur(22px)",
          boxShadow:
            "0 0 0 1px rgba(244,197,106,0.18), 0 40px 80px rgba(0,0,0,0.7)",
          position: "relative",
          zIndex: 1,
          animation: "fadeIn 0.6s ease",
        }}
      >
        {/* LOGO */}
        <div style={{ textAlign: "center", marginBottom: 22 }}>
          <Image src="/logo.png" alt="Logo" width={80} height={80} />
        </div>

        {/* PROGRESS */}
        <div
          style={{
            height: 5,
            width: "100%",
            borderRadius: 999,
            background: "rgba(255,255,255,0.12)",
            marginBottom: 34,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${((step + 1) / steps.length) * 100}%`,
              background:
                "linear-gradient(90deg, var(--gold), #ffd98a)",
              transition: "0.4s ease",
            }}
          />
        </div>

        {/* CONTEÚDO */}
        <h1
          style={{
            fontFamily: "Sora, sans-serif",
            fontSize: 30,
            textAlign: "center",
            marginBottom: 12,
            letterSpacing: "-0.02em",
          }}
        >
          {steps[step].title}
        </h1>

        <p
          style={{
            textAlign: "center",
            fontSize: 16,
            lineHeight: 1.7,
            color: "rgba(255,255,255,0.75)",
            marginBottom: 36,
          }}
        >
          {steps[step].description}
        </p>

        {/* INPUTS */}
        {step === 1 && (
          <div style={{ marginBottom: 28 }}>
            <select style={inputStyle}>
              <option>Estou começando</option>
              <option>Em transição</option>
              <option>Buscando alta performance</option>
            </select>
          </div>
        )}

        {step === 2 && (
          <div style={{ marginBottom: 28 }}>
            <select style={inputStyle}>
              <option>Autoconhecimento</option>
              <option>Produtividade</option>
              <option>Liderança</option>
              <option>Equilíbrio emocional</option>
            </select>
          </div>
        )}

        {/* BOTÃO */}
        <button
          onClick={nextStep}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: 999,
            border: "none",
            cursor: "pointer",
            fontWeight: 800,
            fontSize: 16,
            background:
              "linear-gradient(135deg, var(--gold), #ffd98a)",
            color: "#000",
            transition: "0.3s ease",
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.boxShadow =
              "0 0 36px rgba(244,197,106,0.45)")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.boxShadow = "none")
          }
        >
          {step === steps.length - 1
            ? "Entrar na plataforma"
            : "Continuar"}
        </button>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0% {
            opacity: 0.5;
          }
          50% {
            opacity: 1;
          }
          100% {
            opacity: 0.5;
          }
        }
      `}</style>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "14px 18px",
  borderRadius: 16,
  border: "1px solid rgba(255,255,255,0.18)",
  background: "rgba(10,10,10,0.9)",
  color: "#ffffff",
  fontSize: 15,
  outline: "none",
  appearance: "none",
  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05)",
};

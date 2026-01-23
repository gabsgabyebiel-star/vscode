"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Preencha todos os campos para continuar.");
      return;
    }

    if (!email.includes("@")) {
      setError("Digite um e-mail válido.");
      return;
    }

    setLoading(true);

    const response = isRegister
      ? await supabase.auth.signUp({
          email,
          password,
        })
      : await supabase.auth.signInWithPassword({
          email,
          password,
        });

    if (response.error) {
      setError(response.error.message);
      setLoading(false);
      return;
    }

    setLoading(false);
    router.push("/dashboard");
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 24px 60px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* FUNDO ANIMADO */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at top, rgba(244,197,106,0.12), transparent 45%)",
          animation: "pulse 6s ease-in-out infinite",
          zIndex: 0,
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: 460,
          padding: 42,
          borderRadius: 28,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02))",
          border: "1px solid var(--border)",
          backdropFilter: "blur(18px)",
          boxShadow:
            "0 0 0 1px rgba(244,197,106,0.15), 0 30px 60px rgba(0,0,0,0.6)",
          animation: "fadeIn 0.6s ease",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* LOGO */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <Image src="/logo.png" alt="Logo" width={90} height={90} />
        </div>

        {/* TEXTO */}
        <h1
          style={{
            fontFamily: "Sora, sans-serif",
            fontSize: 32,
            textAlign: "center",
            marginBottom: 8,
          }}
        >
          {isRegister ? "Criar conta" : "Bem-vinda de volta"}
        </h1>

        <p
          style={{
            textAlign: "center",
            fontSize: 16,
            color: "rgba(255,255,255,0.75)",
            marginBottom: 32,
          }}
        >
          {isRegister
            ? "Inicie sua jornada de alta performance"
            : "Acesse sua jornada de alta performance"}
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 18 }}>
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: 18 }}>
            <input
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
            />
          </div>

          {error && (
            <div
              style={{
                marginBottom: 18,
                fontSize: 14,
                color: "#f87171",
                textAlign: "center",
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: 999,
              border: "none",
              cursor: loading ? "default" : "pointer",
              fontWeight: 800,
              fontSize: 16,
              background: "linear-gradient(135deg, var(--gold), #ffd98a)",
              color: "#000",
              opacity: loading ? 0.7 : 1,
              transition: "0.3s ease",
            }}
          >
            {loading
              ? "Processando..."
              : isRegister
              ? "Criar conta"
              : "Iniciar Jornada"}
          </button>
        </form>

        {/* FOOTER */}
        <div
          style={{
            marginTop: 26,
            textAlign: "center",
            fontSize: 14,
            color: "rgba(255,255,255,0.65)",
          }}
        >
          <span
            style={{
              cursor: "pointer",
              color: "var(--gold)",
              fontWeight: 600,
            }}
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister
              ? "Já tenho conta"
              : "Criar uma conta"}
          </span>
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

        @keyframes pulse {
          0% {
            opacity: 0.6;
          }
          50% {
            opacity: 1;
          }
          100% {
            opacity: 0.6;
          }
        }
      `}</style>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "14px 18px",
  borderRadius: 14,
  border: "1px solid var(--border)",
  background: "rgba(255,255,255,0.04)",
  color: "white",
  fontSize: 15,
  outline: "none",
  transition: "0.25s ease",
};

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function CriarConta() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!name || !email || !password || !confirm) {
      setError("Preencha todos os campos para continuar.");
      return;
    }

    if (!email.includes("@")) {
      setError("Digite um e-mail válido.");
      return;
    }

    if (password.length < 6) {
      setError("A senha deve ter no mínimo 6 caracteres.");
      return;
    }

    if (password !== confirm) {
      setError("As senhas não coincidem.");
      return;
    }

    setError("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("Conta criada com sucesso ✨");
    }, 1500);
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
      {/* FUNDO VIVO */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at top, rgba(244,197,106,0.14), transparent 45%)",
          animation: "pulse 6s ease-in-out infinite",
          zIndex: 0,
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: 480,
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
          Criar sua conta
        </h1>

        <p
          style={{
            textAlign: "center",
            fontSize: 16,
            color: "rgba(255,255,255,0.75)",
            marginBottom: 32,
          }}
        >
          Comece sua jornada de evolução
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <input
              placeholder="Nome completo"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <input
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: 18 }}>
            <input
              type="password"
              placeholder="Confirmar senha"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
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
              transition: "0.3s ease",
              opacity: loading ? 0.7 : 1,
            }}
            onMouseOver={(e) =>
              !loading &&
              (e.currentTarget.style.boxShadow =
                "0 0 32px var(--gold-glow)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.boxShadow = "none")
            }
          >
            {loading ? "Criando conta..." : "Criar conta"}
          </button>
        </form>

        {/* LINK */}
        <div
          style={{
            marginTop: 26,
            textAlign: "center",
            fontSize: 14,
            color: "rgba(255,255,255,0.65)",
          }}
        >
          Já possui conta?{" "}
          <Link
            href="/login"
            style={{
              color: "var(--gold)",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Entrar
          </Link>
        </div>
      </div>

      {/* ANIMAÇÕES */}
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

"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function LoginPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="home-bg">
      <div className={`login-card ${mounted ? "show" : ""}`}>
        {/* LOGO */}
        <div className="login-logo">
          <Image
            src="/logo.png"
            alt="Instituto Alta Performance Feminina"
            width={76}
            height={76}
            priority
          />
        </div>

        {/* TEXTO */}
        <h1 className="login-title">Acesso à Plataforma</h1>
        <p className="login-subtitle">
          Área exclusiva do Instituto de Alta Performance Feminina
        </p>

        {/* FORM */}
        <form className="login-form">
          <input type="text" placeholder="Usuário" />
          <input type="password" placeholder="Senha" />

          <button type="submit">Entrar</button>
        </form>

        {/* LINKS */}
        <div className="login-links">
          <a href="/signup">Criar conta</a>
          <span>•</span>
          <a href="/forgot-password">Esqueci minha senha</a>
        </div>
      </div>
    </div>
  );
}

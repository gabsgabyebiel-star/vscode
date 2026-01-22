"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const menu = [
  { id: "inicio", label: "Início" },
  { id: "instituto", label: "Instituto" },
  { id: "visao", label: "Visão" },
  { id: "plataforma", label: "Plataforma" },
  { id: "metodologia", label: "Metodologia" },
  { id: "programas", label: "Programas" },
];

export default function Home() {
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header>
        <div className="logo-area">
          <Image src="/logo.png" alt="Logo" width={36} height={36} />
          <span>Instituto Feminino</span>
        </div>

        <nav>
          {menu.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? "active" : ""}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <span className="nav-button">Entrar</span>
      </header>

      <main>
        <section id="inicio" className="hero">
          {/* 🔥 LOGO ADICIONADA — NÃO ALTERA NADA */}
          <Image
            src="/logo.png"
            alt="Instituto Alta Performance Feminina"
            width={110}
            height={110}
            style={{ margin: "0 auto 32px" }}
          />

          <h1>
            Alta Performance <br />
            <span>Feminina & Tecnológica</span>
          </h1>

          <p>
            Um instituto digital de nova geração que integra ciência, tecnologia
            avançada e consciência feminina para formar mulheres estrategistas,
            autônomas e preparadas para o futuro.
          </p>
        </section>

        <section id="instituto" className="section">
          <h2>O Instituto</h2>
          <div className="cards">
            <div className="card">
              <h3>Arquitetura do Desenvolvimento</h3>
              <p>
                Estruturamos a evolução feminina como um sistema inteligente,
                baseado em ciência, tecnologia e consciência emocional.
              </p>
            </div>
            <div className="card">
              <h3>Base Científica Aplicada</h3>
              <p>
                Neurociência, psicologia comportamental, dados e tecnologia
                aplicada ao desenvolvimento humano.
              </p>
            </div>
            <div className="card">
              <h3>Ecossistema Digital</h3>
              <p>
                Uma plataforma segura, futurista e inteligente que acompanha a
                evolução real de cada mulher.
              </p>
            </div>
          </div>
        </section>

        <section id="visao" className="section dark">
          <h2>Visão Estratégica</h2>
          <p style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
            Criar uma nova geração de mulheres capazes de operar em alto nível
            com equilíbrio emocional, inteligência estratégica e domínio da
            própria vida.
          </p>
        </section>

        <section id="plataforma" className="section">
          <h2>Tecnologia da Plataforma</h2>
          <div className="cards">
            <div className="card">
              <h3>Jornadas Inteligentes</h3>
              <p>
                Trilhas guiadas por dados, consciência emocional e progresso
                real.
              </p>
            </div>
            <div className="card">
              <h3>Conteúdo de Alta Precisão</h3>
              <p>
                Aulas, práticas e materiais desenvolvidos com base científica.
              </p>
            </div>
            <div className="card">
              <h3>Ambiente Seguro & Privado</h3>
              <p>
                Tecnologia pensada para acolher, proteger e evoluir.
              </p>
            </div>
          </div>
        </section>

        <section id="metodologia" className="section dark">
          <h2>Metodologia Proprietária</h2>
          <div className="timeline">
            <div className="step">Autoconhecimento</div>
            <div className="step">Clareza Emocional</div>
            <div className="step">Estratégia</div>
            <div className="step">Execução Consciente</div>
          </div>
        </section>

        <section id="programas" className="section">
          <h2>Programas de Evolução</h2>
          <div className="cards">
            <div className="card">
              <h3>Essência</h3>
              <p>
                Reconexão emocional profunda e reconstrução da identidade
                feminina.
              </p>
            </div>
            <div className="card">
              <h3>Alta Performance</h3>
              <p>
                Produtividade estratégica sem desconexão emocional.
              </p>
            </div>
            <div className="card">
              <h3>Liderança Feminina</h3>
              <p>
                Posicionamento, visão e impacto no mundo real.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-content">
          <Image src="/logo.png" alt="Logo" width={18} height={18} />
          <span>Instituto Alta Performance Feminina — 2026</span>
        </div>
      </footer>
    </>
  );
}

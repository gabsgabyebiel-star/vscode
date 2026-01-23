"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const menu = [
  { id: "inicio", label: "Início" },
  { id: "instituto", label: "Instituto" },
  { id: "visao", label: "Visão" },
  { id: "plataforma", label: "Plataforma" },
  { id: "metodologia", label: "Metodologia" },
  { id: "funciona", label: "Como Funciona" },
  { id: "programas", label: "Programas" },
];

const steps = [
  {
    title: "Diagnóstico Inteligente",
    description:
      "Mapeamento emocional, comportamental e estratégico que orienta toda a jornada da usuária dentro da plataforma.",
  },
  {
    title: "Jornada Personalizada",
    description:
      "Conteúdos, práticas e decisões organizadas conforme o momento real de cada mulher.",
  },
  {
    title: "Execução Consciente",
    description:
      "Aplicação prática no dia a dia com clareza emocional e estratégia.",
  },
  {
    title: "Evolução Contínua",
    description:
      "A jornada se adapta conforme o crescimento, criando progresso real e sustentável.",
  },
];

export default function Home() {
  const [active, setActive] = useState("inicio");
  const [activeStep, setActiveStep] = useState(0);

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
      {/* HEADER */}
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

        {/* 🔥 AGORA FUNCIONAL */}
        <Link href="/login" className="nav-button">
          Entrar
        </Link>
      </header>

      <main>
        {/* HERO */}
        <section id="inicio" className="hero">
          <Image
            src="/logo.png"
            alt="Instituto Alta Performance Feminina"
            width={220}
            height={220}
            style={{ margin: "0 auto 20px" }}
          />

          <h1>
            Alta Performance <br />
            <span>Feminina & Tecnológica</span>
          </h1>

          <p>
            Um instituto digital de nova geração que integra ciência, tecnologia
            avançada e consciência feminina.
          </p>
        </section>

        {/* INSTITUTO */}
        <section id="instituto" className="section">
          <h2>O Instituto</h2>

          <div className="cards">
            <div className="card">
              <h3>Arquitetura do Desenvolvimento</h3>
              <p>Evolução feminina estruturada como um sistema inteligente.</p>
            </div>

            <div className="card">
              <h3>Base Científica Aplicada</h3>
              <p>Neurociência, psicologia comportamental e dados.</p>
            </div>

            <div className="card">
              <h3>Ecossistema Digital</h3>
              <p>Plataforma segura, futurista e inteligente.</p>
            </div>
          </div>
        </section>

        {/* VISÃO */}
        <section id="visao" className="section dark">
          <h2>Visão Estratégica</h2>
          <p className="center-text">
            Criar mulheres capazes de operar em alto nível com equilíbrio
            emocional, estratégia e domínio da própria vida.
          </p>
        </section>

        {/* PLATAFORMA */}
        <section id="plataforma" className="section">
          <h2>Tecnologia da Plataforma</h2>

          <div className="cards">
            <div className="card">
              <h3>Jornadas Inteligentes</h3>
              <p>Trilhas guiadas por dados e consciência.</p>
            </div>

            <div className="card">
              <h3>Conteúdo de Alta Precisão</h3>
              <p>Conteúdo desenvolvido com base científica.</p>
            </div>

            <div className="card">
              <h3>Ambiente Seguro</h3>
              <p>Privacidade e acolhimento em primeiro lugar.</p>
            </div>
          </div>
        </section>

        {/* METODOLOGIA */}
        <section id="metodologia" className="section dark">
          <h2>Metodologia Proprietária</h2>

          <div className="timeline">
            <div className="step">Autoconhecimento</div>
            <div className="step">Clareza Emocional</div>
            <div className="step">Estratégia</div>
            <div className="step">Execução</div>
          </div>
        </section>

        {/* COMO FUNCIONA */}
        <section id="funciona" className="section">
          <h2>Como Funciona</h2>

          <div className="how-container">
            <div className="how-steps">
              {steps.map((step, index) => (
                <button
                  key={index}
                  className={`how-step ${
                    activeStep === index ? "active" : ""
                  }`}
                  onClick={() => setActiveStep(index)}
                >
                  {step.title}
                </button>
              ))}
            </div>

            <div className="how-content">
              <h3>{steps[activeStep].title}</h3>
              <p>{steps[activeStep].description}</p>
            </div>
          </div>
        </section>

        {/* PROGRAMAS */}
        <section id="programas" className="section">
          <h2>Programas de Evolução</h2>

          <div className="cards">
            <div className="card">
              <h3>Essência</h3>
              <p>Reconexão e identidade feminina.</p>
            </div>

            <div className="card">
              <h3>Alta Performance</h3>
              <p>Produtividade com equilíbrio.</p>
            </div>

            <div className="card">
              <h3>Liderança Feminina</h3>
              <p>Posicionamento e impacto real.</p>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <div className="footer-content">
          <Image src="/logo.png" alt="Logo" width={18} height={18} />
          <span>Instituto Alta Performance Feminina — 2026</span>
        </div>
      </footer>
    </>
  );
}

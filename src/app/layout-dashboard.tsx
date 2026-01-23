"use client";

import Image from "next/image";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* SIDEBAR */}
      <aside
        style={{
          width: 260,
          padding: "32px 24px",
          borderRight: "1px solid var(--border)",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.01))",
          backdropFilter: "blur(16px)",
        }}
      >
        {/* LOGO */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 48,
          }}
        >
          <Image src="/logo.png" alt="Logo" width={36} height={36} />
          <strong style={{ fontSize: 16 }}>Plataforma</strong>
        </div>

        {/* MENU */}
        <nav style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <NavItem href="/dashboard">Dashboard</NavItem>
          <NavItem href="/jornada">Minha Jornada</NavItem>
          <NavItem href="/exercicios">Exercícios</NavItem>
          <NavItem href="/perfil">Perfil</NavItem>
        </nav>
      </aside>

      {/* CONTEÚDO */}
      <main style={{ flex: 1 }}>{children}</main>
    </div>
  );
}

function NavItem({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      style={{
        padding: "12px 16px",
        borderRadius: 12,
        textDecoration: "none",
        color: "rgba(255,255,255,0.75)",
        fontSize: 15,
        transition: "0.25s ease",
      }}
      onMouseOver={(e) =>
        (e.currentTarget.style.background =
          "rgba(244,197,106,0.12)")
      }
      onMouseOut={(e) =>
        (e.currentTarget.style.background = "transparent")
      }
    >
      {children}
    </Link>
  );
}

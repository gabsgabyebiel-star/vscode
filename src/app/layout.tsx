import "./globals.css";

export const metadata = {
  title: "Instituto de Alta Performance Feminina",
  description: "Desenvolvimento e alta performance feminina",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

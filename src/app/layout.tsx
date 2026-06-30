import type { Metadata } from "next";
import Navigation from "./_components/Navigation";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s / Retífica Estação",
    default: "Retífica Estação",
  },
  description: "Site da maior retífica de Franca e região, Retífica Estação!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt'BR">
      <body className={inter.className}>
        <header>
          <Navigation />
        </header>

        {children}

        <footer>Todos os direitos reservados. Marcelo Murakami</footer>
      </body>
    </html>
  );
}

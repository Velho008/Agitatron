import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CuidaSimples: IA Trabalhe Para Nós | Programa Quem Ama Cuida',
  description:
    'Gestão visual de projetos sociais com alertas inteligentes, registro em 20 segundos, rebalanceamento em 1 clique e trava automática LGPD/ECA. Equipe Agitatron: Hackathon PMI-DF 2026.',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="font-sans bg-cuida-canvas text-slate-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}

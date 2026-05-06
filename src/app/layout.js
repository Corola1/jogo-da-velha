import './globals.css';

export const metadata = {
  title: 'Jogo da Velha',
  description: 'Jogo da Velha em Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

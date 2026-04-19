import "./globals.css";

export const metadata = {
  title: "BookStore",
  description: "Loja virtual de livros com catalogo, carrinho e checkout.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

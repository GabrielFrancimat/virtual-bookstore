import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-section">
          <h4>BookStore</h4>
          <p>Sua livraria premium online com os melhores titulos e atendimento dedicado.</p>
        </div>
        <div className="footer-section">
          <h4>Links</h4>
          <ul>
            <li>
              <Link href="/catalogo">Catalogo</Link>
            </li>
            <li>
              <Link href="/perfil">Minha conta</Link>
            </li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Atendimento</h4>
          <ul>
            <li>Entregas</li>
            <li>Pagamentos</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contato</h4>
          <ul>
            <li>gabrielgestortp1@gmail.com</li>
            <li>(85) 98536-8927</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 BookStore. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

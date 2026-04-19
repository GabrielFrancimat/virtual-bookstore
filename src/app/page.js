import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SupabaseStatus from "@/components/SupabaseStatus";

export default function Home() {
  return (
    <>
      <div className="grain-overlay" />
      <Header />
      <main>
        <section className="hero">
          <div className="hero-bg-pattern" />
          <div className="hero-content">
            <h1>
              Descubra seu
              <br />
              proximo livro
            </h1>
            <p className="hero-subtitle">
              Milhares de titulos selecionados para transformar sua jornada de leitura.
            </p>
            <div className="cta-buttons">
              <Link href="/catalogo" className="btn btn-primary">
                Explorar catalogo
              </Link>
              <Link href="/cadastro" className="btn btn-secondary">
                Criar conta
              </Link>
            </div>
            <SupabaseStatus />
          </div>
        </section>

        <section className="features">
          <div className="features-grid">
            <article className="feature-card">
              <div className="feature-icon">50K</div>
              <h3>Colecao premium</h3>
              <p>Titulos de varias categorias e generos selecionados para leitores exigentes.</p>
            </article>
            <article className="feature-card">
              <div className="feature-icon">24h</div>
              <h3>Entrega expressa</h3>
              <p>Fluxo de compra preparado para receber calculo de frete e pedidos reais.</p>
            </article>
            <article className="feature-card">
              <div className="feature-icon">IA</div>
              <h3>Recomendacoes</h3>
              <p>Estrutura pronta para evoluir para recomendacoes baseadas no historico.</p>
            </article>
          </div>
        </section>

        <section className="showcase">
          <div className="showcase-content">
            <h2>Por que escolher a BookStore?</h2>
            <p>Uma experiencia de livraria online com catalogo, carrinho, checkout e perfil.</p>
            <div className="stats">
              <div className="stat-item">
                <span className="stat-number">18</span>
                <span className="stat-label">TITULOS INICIAIS</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">7</span>
                <span className="stat-label">CATEGORIAS</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">RESPONSIVO</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">PG</span>
                <span className="stat-label">POSTGRES</span>
              </div>
            </div>
            <Link href="/catalogo" className="btn btn-primary showcase-button">
              Comecar agora
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

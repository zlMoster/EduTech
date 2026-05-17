import "../styles/highlights.css";

function Highlights() {
  return (
    <section className="highlights">

      <div className="highlights-container">

        <div className="highlights-header">

          <h2 className="highlights-title">Por que escolher a EduTech?</h2>

          <p className="highlights-subtitle">Uma plataforma moderna focada no seu aprendizado.</p>

        </div>

        <div className="highlights-grid">

          <div className="highlight-card">
            <h2 className="highlight-number">+10k</h2>
            <p className="highlight-text">Alunos ativos</p>
          </div>

          <div className="highlight-card">
            <h2 className="highlight-number">150+</h2>
            <p className="highlight-text">Cursos disponíveis</p>
          </div>

          <div className="highlight-card">
            <h2 className="highlight-number">24h</h2>
            <p className="highlight-text">Suporte online</p>
          </div>

          <div className="highlight-card">
            <h2 className="highlight-number">95%</h2>
            <p className="highlight-text">Satisfação dos alunos</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Highlights;
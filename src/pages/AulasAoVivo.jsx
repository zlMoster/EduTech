import Header from "../components/Header";
import Footer from "../components/Footer";

import "../styles/aulasAoVivo.css";

function AulasAoVivo() {
  return (
    <>
      <Header />

      <section className="aulas-page">

        <div className="aulas-container">

          <h1 className="aulas-title">
            Aulas ao Vivo
          </h1>

          <img
            className="aulas-image"
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7"
            alt="Aulas ao Vivo"
          />

          <p className="aulas-text">
            A EduTech também oferece aulas ao vivo para aumentar
            a interação entre alunos e professores.
          </p>

          <p className="aulas-text">
            Durante as aulas, os estudantes podem tirar dúvidas em
            tempo real, participar de atividades e acompanhar
            explicações mais detalhadas.
          </p>

          <p className="aulas-text">
            Essa experiência torna o aprendizado mais dinâmico e
            ajuda no melhor aproveitamento dos conteúdos estudados.
          </p>

          <h3 className="aulas-subtitle">
            Vantagens
          </h3>

          <ul className="aulas-list">

            <li className="aulas-item">
              Interação em tempo real
            </li>

            <li className="aulas-item">
              Melhor acompanhamento dos professores
            </li>

            <li className="aulas-item">
              Aprendizado mais dinâmico
            </li>

            <li className="aulas-item">
              Maior participação dos alunos
            </li>

          </ul>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default AulasAoVivo;
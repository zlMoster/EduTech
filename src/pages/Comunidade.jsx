import Header from "../components/Header";
import Footer from "../components/Footer";

import "../styles/comunidade.css";

function Comunidade() {
  return (
    <>
      <Header />

      <section className="comunidade-page">

        <div className="comunidade-container">

          <h1 className="comunidade-title">
            Comunidade
          </h1>

          <img
            className="comunidade-image"
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            alt="Comunidade"
          />

          <p className="comunidade-text">
            A comunidade da EduTech conecta alunos e professores
            em um ambiente colaborativo e moderno.
          </p>

          <p className="comunidade-text">
            Os usuários podem compartilhar experiências,
            trocar conhecimentos e participar de discussões
            relacionadas aos cursos da plataforma.
          </p>

          <p className="comunidade-text">
            Isso ajuda no desenvolvimento pessoal e profissional
            dos estudantes, além de fortalecer o aprendizado coletivo.
          </p>

          <h3 className="comunidade-subtitle">
            Vantagens
          </h3>

          <ul className="comunidade-list">

            <li className="comunidade-item">
              Troca de experiências
            </li>

            <li className="comunidade-item">
              Maior interação entre alunos
            </li>

            <li className="comunidade-item">
              Ambiente colaborativo
            </li>

            <li className="comunidade-item">
              Desenvolvimento em grupo
            </li>

          </ul>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Comunidade;  
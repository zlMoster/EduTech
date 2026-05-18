import Header from "../components/Header";
import Footer from "../components/Footer";

import "../styles/cursosOnline.css";

function CursosOnline() {
  return (
    <>
      <Header />

      <section className="cursos-page">

        <div className="cursos-container">

          <h1 className="cursos-title">
            Cursos Online
          </h1>

          <img
            className="cursos-image"
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
            alt="Cursos Online"
          />

          <p className="cursos-text">
            A EduTech oferece cursos online modernos e atualizados
            para alunos que desejam aprender de forma prática e acessível.
          </p>

          <p className="cursos-text">
            Nossa plataforma permite estudar de qualquer lugar e
            em qualquer horário, facilitando a rotina dos estudantes
            e tornando o aprendizado mais flexível.
          </p>

          <p className="cursos-text">
            Os cursos são desenvolvidos com conteúdos organizados,
            aulas intuitivas e materiais de apoio para melhorar
            a experiência do aluno.
          </p>

          <h3 className="cursos-subtitle">
            Vantagens
          </h3>

          <ul className="cursos-list">

            <li className="cursos-item">
              Acesso ilimitado aos conteúdos
            </li>

            <li className="cursos-item">
              Flexibilidade para estudar
            </li>

            <li className="cursos-item">
              Plataforma moderna e responsiva
            </li>

            <li className="cursos-item">
              Aprendizado simples e organizado
            </li>

          </ul>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default CursosOnline;
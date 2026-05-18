import Header from "../components/Header";
import Footer from "../components/Footer";

import "../styles/certificados.css";

function Certificados() {
  return (
    <>
      <Header />

      <section className="certificados-page">

        <div className="certificados-container">

          <h1 className="certificados-title">
            Certificados
          </h1>

          <img
            className="certificados-image"
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Certificados"
          />

          <p className="certificados-text">
            Ao finalizar os cursos da EduTech, os alunos recebem
            certificados digitais que comprovam sua participação
            e aprendizado.
          </p>

          <p className="certificados-text">
            Os certificados ajudam no desenvolvimento profissional
            e podem ser utilizados para enriquecer currículos e
            comprovar conhecimentos adquiridos.
          </p>

          <p className="certificados-text">
            Todo o processo é rápido e digital, permitindo que o
            aluno tenha acesso imediato ao documento após concluir
            suas atividades.
          </p>

          <h3 className="certificados-subtitle">
            Vantagens
          </h3>

          <ul className="certificados-list">

            <li className="certificados-item">
              Certificados digitais rápidos
            </li>

            <li className="certificados-item">
              Valorização profissional
            </li>

            <li className="certificados-item">
              Facilidade para compartilhar
            </li>

            <li className="certificados-item">
              Reconhecimento do aprendizado
            </li>

          </ul>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Certificados;
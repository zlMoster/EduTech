import Header from "../components/Header";
import Footer from "../components/Footer";

import "../styles/contato.css";

function Contato() {
  return (
    <>
      <Header />

      <section className="contato">

        <div className="contato-container">

          <h1 className="contato-title">
            Entre em Contato
          </h1>

          <p className="contato-text">
            Tire suas dúvidas ou envie sugestões.
          </p>

          <form className="contato-form">

            <input
              type="text"
              placeholder="Seu nome"
              className="contato-input"
            />

            <input
              type="email"
              placeholder="Seu email"
              className="contato-input"
            />

            <textarea
              placeholder="Digite sua mensagem"
              className="contato-textarea"
            ></textarea>

            <button className="contato-button">
              Enviar Mensagem
            </button>

          </form>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Contato;
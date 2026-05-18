import { Link } from 'react-router-dom'


function HeroSection() {
  // Seção principal da página inicial com título, descrição e botão de ação
  return (
    <section id="inicio" className="hero text-white d-flex align-items-center"> {/* Seção principal da página inicial */}

      <div className="container text-center"> {/* Container centralizado */}

        <h1>Plataforma Educacional Online</h1> {/* Título da seção */}

        <p className="mt-3">Aprenda com cursos online de forma simples e prática.</p> {/* Descrição da seção */}

        <Link to="/recursos" className="btn btn-light mt-4">Saiba Mais</Link> {/* Link para a página de recursos */}

      </div>

    </section>
  )
}

export default HeroSection
import { Link } from 'react-router-dom'

function HeroSection() {
  return (
    <section
      id="inicio"
      className="hero text-white d-flex align-items-center"
    >

      <div className="container text-center">

        <h1>
          Plataforma Educacional Online
        </h1>

        <p className="mt-3">
          Aprenda com cursos online de forma simples e prática.
        </p>

        <Link
          to="/recursos"
          className="btn btn-light mt-4"
        >
          Saiba Mais
        </Link>

      </div>

    </section>
  )
}

export default HeroSection
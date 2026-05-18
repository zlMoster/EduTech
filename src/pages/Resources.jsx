import { Link } from 'react-router-dom'

import Header from '../components/Header'
import Footer from '../components/Footer'

function Resources() {
  return (
    <>
      <Header />

      <div className="container py-5">

        <h1 className="text-center mb-5">
          Recursos da Plataforma
        </h1>

        <div className="row g-4">

          <div className="col-md-6">
            <div className="card p-4 h-100">

              <h3>Cursos Online</h3>

              <p>
                Cursos modernos para melhorar seu aprendizado.
              </p>

              <Link to="/cursos-online" className="btn btn-primary">
                Ver Mais
              </Link>

            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-4 h-100">

              <h3>Certificados</h3>

              <p>
                Certificados digitais reconhecidos.
              </p>

              <Link to="/certificados" className="btn btn-primary">
                Ver Mais
              </Link>

            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-4 h-100">

              <h3>Aulas ao Vivo</h3>

              <p>
                Aulas em tempo real com professores.
              </p>

              <Link to="/aulas-ao-vivo" className="btn btn-primary">
                Ver Mais
              </Link>

            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-4 h-100">

              <h3>Comunidade</h3>

              <p>
                Interação entre alunos e professores.
              </p>

              <Link to="/comunidade" className="btn btn-primary">
                Ver Mais
              </Link>

            </div>
          </div>

        </div>

      </div>

      <Footer />
    </>
  )
}

export default Resources
import { Link } from 'react-router-dom'

import Header from '../components/Header'
import Footer from '../components/Footer'

import '../styles/resources.css'

function Resources() {
  // Página de recursos que mostra links rápidos para cursos, certificados, aulas ao vivo e comunidade
  return (
    <div className="resources-wrapper">

      <Header/>

      <main className="resources-container">

        <h1 className="resources-title">Recursos da Plataforma</h1>

        <div className="resources-grid">

          <div className="resource-card">

            <h3>Cursos Online</h3>

            <p>Cursos modernos para melhorar seu aprendizado.</p>

            <Link to="/cursos-online" className="resource-button">Ver Mais</Link>

          </div>

          <div className="resource-card">

            <h3>Certificados</h3>

            <p>Certificados digitais reconhecidos.</p>

            <Link to="/certificados" className="resource-button">Ver Mais</Link>

          </div>

          <div className="resource-card">

            <h3>Aulas ao Vivo</h3>

            <p>Aulas em tempo real com professores.</p>

            <Link to="/aulas-ao-vivo" className="resource-button">Ver Mais</Link>

          </div>

          <div className="resource-card">

            <h3>Comunidade</h3>

            <p>Interação entre alunos e professores.</p>

            <Link to="/comunidade" className="resource-button">Ver Mais</Link>

          </div>

        </div>

      </main>

      <Footer/>

    </div>
  )
}

export default Resources
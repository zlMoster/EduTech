import { Link } from 'react-router-dom'
import { FaGraduationCap } from "react-icons/fa";

import "../styles/header.css"

function Header() { 
  // Cabeçalho que mostra a logo e os links principais do site
  return (
    <header className="header">

      <div className="header-container">

        <Link className="logo" to="/"><FaGraduationCap className="logo-icon" />EduTech</Link>  {/* Logo do site */}

        <nav className="nav-menu">

        <ul className="nav-list">

        <li>
          <Link className="nav-link" to="/"> Início</Link> {/* Link para a página inicial */}
        </li>

        <li>
          <Link className="nav-link" to="/recursos">Recursos</Link> {/* Link para a página de recursos */}
        </li>

        <li>
         <Link className="nav-link" to="/contato">Contato</Link> {/* Link para a página de contato */}
        </li>

          </ul>

        </nav>

      </div>

    </header>
  )
}

export default Header
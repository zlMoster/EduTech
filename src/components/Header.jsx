import { Link } from 'react-router-dom'

import "../styles/header.css"

function Header() {
  return (
    <header className="header">

      <div className="header-container">

        <Link className="logo" to="/">
          EduTech
        </Link>

        <nav className="nav-menu">

          <ul className="nav-list">

            <li>
              <Link className="nav-link" to="/">
                Início
              </Link>
            </li>

            <li>
              <Link className="nav-link" to="/recursos">
                Recursos
              </Link>
            </li>

            <li>
              <Link className="nav-link" to="/contato">
  Contato
</Link>
            </li>

          </ul>

        </nav>

      </div>

    </header>
  )
}

export default Header
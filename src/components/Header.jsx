import "../styles/header.css";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="header-container">

        <Link className="logo" to="/">EduTech</Link>

        <nav className="nav-menu">
          <ul className="nav-list">

            <Link className="nav-link" to="/">Início</Link>

            <li>
              <a className="nav-link" href="#recursos">Recursos</a>
            </li>

            <Link className="nav-link" to="/contato">Contato</Link>
          </ul>
        </nav>

      </div>
    </header>
  );
}

export default Header;
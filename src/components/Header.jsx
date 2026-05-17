import "../styles/header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-container">

        <a className="logo" href="#inicio"> EduTech</a>

        <nav className="nav-menu">
          <ul className="nav-list">

            <li>
              <a className="nav-link" href="#inicio">Início</a>
            </li>

            <li>
              <a className="nav-link" href="#recursos">Recursos</a>
            </li>

            <li>
              <a className="nav-link" href="#contato">Contato</a>
            </li>

          </ul>
        </nav>

      </div>
    </header>
  );
}

export default Header;
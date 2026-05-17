function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary py-3">
      <div className="container">

        <a className="navbar-brand fw-bold" href="#inicio">EduTech</a>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <a className="nav-link" href="#inicio">Início</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#recursos">Recursos</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#contato">Contato</a>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  )
}

export default Header
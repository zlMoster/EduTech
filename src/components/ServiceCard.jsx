import { Link } from 'react-router-dom'

function ServiceCard({ title, description, icon: Icon, link }) {
  return (
    <div className="col-md-6 col-lg-3">

      <div className="card h-100 shadow border-0 text-center p-4">

        <div className="mb-3">
          <Icon size={55} className="text-primary" />
        </div>

        <h4>{title}</h4>

        <p className="text-muted">
          {description}
        </p>

        <Link to={link} className="btn btn-primary mt-3">
          Saiba Mais
        </Link>

      </div>

    </div>
  )
}

export default ServiceCard
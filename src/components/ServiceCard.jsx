import { Link } from 'react-router-dom'

function ServiceCard({ title, description, icon: Icon, link }) {
  // Componente de cartão de serviço usado para mostrar um ícone, título, descrição e link
  return (
    <div className="col-md-6 col-lg-3">

      <div className="card h-100 shadow border-0 text-center p-4">
        
        <div className="mb-3">
          <Icon size={55} className="text-primary"/>
        </div>

        {/* Título do cartão de serviço */}

        <h4>{title}</h4>

        {/* Descrição do cartão de serviço */}

        <p className="text-muted">{description}</p>

        {/* Link para mais informações */}
        <Link to={link} className="btn btn-primary mt-3">Saiba Mais</Link>

      </div>

    </div>
  )
}

export default ServiceCard
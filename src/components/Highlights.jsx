function Highlights() {
  // Seção de destaques que mostra benefícios e números principais da plataforma
  return (
    <section className="py-5 bg-white">
      <div className="container">

        {/* Texto para a seção de destaques */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Por que escolher a EduTech?</h2> 
          <p className="text-muted">Uma plataforma moderna focada no seu aprendizado.</p>

        </div>

        <div className="row text-center">

           {/* Cartão de destaque 1 */}

          <div className="col-md-3 mb-4">
            <div className="p-4 shadow-sm rounded bg-light h-100">
              <h2 className="text-primary fw-bold">+10k</h2>
              <p>Alunos ativos</p>
            </div>
          </div>

            {/* Cartão de destaque 2 */}

          <div className="col-md-3 mb-4">
            <div className="p-4 shadow-sm rounded bg-light h-100">
              <h2 className="text-primary fw-bold">150+</h2>
              <p>Cursos disponíveis</p>
            </div>
          </div>

           {/* Cartão de destaque 3 */}
           
          <div className="col-md-3 mb-4">
            <div className="p-4 shadow-sm rounded bg-light h-100">
              <h2 className="text-primary fw-bold">24h</h2>
              <p>Suporte online</p>
            </div>
          </div>

          {/* Cartão de destaque 4 */}
          
          <div className="col-md-3 mb-4">
            <div className="p-4 shadow-sm rounded bg-light h-100">
              <h2 className="text-primary fw-bold">95%</h2>
              <p>Satisfação dos alunos</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Highlights
import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import ServiceCard from '../components/ServiceCard'
import Highlights from '../components/Highlights'
import Footer from '../components/Footer'

import services from '../data/services'

function Home() {
  // Página inicial que combina o cabeçalho, seção principal, cards de recursos, destaques e rodapé
  return (
    <>
      <Header/>

      <HeroSection/>

      <section id="recursos" className="container py-5">

        <h2 className="text-center mb-5">Recursos da Plataforma</h2>

        <div className="row g-4">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              icon={service.icon}
              link={service.link}
            />
          ))}
        </div>

      </section>

      <Highlights/>

      <Footer/>
    </>
  )
}

export default Home
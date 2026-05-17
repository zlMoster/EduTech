import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ServiceCard from "./components/ServiceCard";
import Highlights from "./components/Highlights";
import Footer from "./components/Footer";

import Contato from "./pages/Contato";

import services from "./data/services";

function Home() {
  return (
    <>
      <HeroSection />

      <section id="recursos" className="container py-5">

        <h2 className="text-center mb-5">Recursos da Plataforma</h2>

        <div className="row g-4">

          {services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}

        </div>

      </section>

      <Highlights/>
    </>
  );
  
    <BrowserRouter>

      <Header/>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/contato" element={<Contato />} />

      </Routes>

      <Footer/>

    </BrowserRouter>
}

export default App;
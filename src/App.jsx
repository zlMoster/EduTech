import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Resources from './pages/Resources'

import CursosOnline from './pages/CursosOnline'
import Certificados from './pages/Certificados'
import AulasAoVivo from './pages/AulasAoVivo'
import Comunidade from './pages/Comunidade'

import Contato from './pages/Contato'

function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/recursos" element={<Resources />} />

      <Route path="/cursos-online" element={<CursosOnline />} />

      <Route path="/certificados" element={<Certificados />} />

      <Route path="/aulas-ao-vivo" element={<AulasAoVivo />} />

      <Route path="/comunidade" element={<Comunidade />} />

      <Route path="/contato" element={<Contato />} />

    </Routes>
  )
}

export default App
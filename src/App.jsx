import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from './componentes/Navbar.jsx'
import { Inicio } from './vistas/Inicio.jsx'
import { Proveedores } from './vistas/Proveedores.jsx'
import { Productos } from './vistas/Productos.jsx'

export function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/proveedores" element={<Proveedores />} />
        <Route path="/productos" element={<Productos />} />
      </Routes>
    </BrowserRouter>
  )
}

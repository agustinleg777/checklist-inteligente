import { useState, useEffect } from 'react'
import { FormularioProducto } from '../componentes/FormularioProducto.jsx'

const API_URL = 'http://localhost/checklist-inteligente/backend-php/productos.php'

export function Productos() {
  const [productos, setProductos] = useState([])
  const [nombre, setNombre] = useState('')
  const [stock, setStock] = useState('')
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    cargarProductos()
  }, [])

  async function cargarProductos() {
    try {
      const respuesta = await fetch(API_URL)
      if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`)
      const datos = await respuesta.json()
      setProductos(datos)
    } catch (error) {
      console.error('No se pudieron cargar los productos:', error)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!nombre.trim() || !stock.toString().trim()) return

    if (editId !== null) {
      await fetch(`${API_URL}?id=${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, stock })
      })
      setEditId(null)
    } else {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, stock })
      })
    }

    setNombre('')
    setStock('')
    cargarProductos()
  }

  function handleEdit(producto) {
    setEditId(producto.id)
    setNombre(producto.nombre)
    setStock(producto.stock)
  }

  async function handleDelete(id) {
    await fetch(`${API_URL}?id=${id}`, { method: 'DELETE' })
    if (editId === id) {
      setEditId(null)
      setNombre('')
      setStock('')
    }
    cargarProductos()
  }

  return (
    <div className="container mt-4">
      <h1>Productos</h1>

      <FormularioProducto
        nombre={nombre}
        setNombre={setNombre}
        stock={stock}
        setStock={setStock}
        editId={editId}
        onSubmit={handleSubmit}
      />

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>{p.stock}</td>
              <td>
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(p)}>Editar</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

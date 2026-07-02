import { useState, useEffect } from 'react'
import { FormularioProveedor } from '../componentes/FormularioProveedor.jsx'

const API_URL = 'http://localhost/checklist-inteligente/backend-php/proveedores.php'

export function Proveedores() {
  const [proveedores, setProveedores] = useState([])
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    cargarProveedores()
  }, [])

  async function cargarProveedores() {
    try {
      const respuesta = await fetch(API_URL)
      if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`)
      const datos = await respuesta.json()
      setProveedores(datos)
    } catch (error) {
      console.error('No se pudieron cargar los proveedores:', error)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!nombre.trim() || !telefono.trim()) return

    if (editId !== null) {
      await fetch(`${API_URL}?id=${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, telefono })
      })
      setEditId(null)
    } else {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, telefono })
      })
    }

    setNombre('')
    setTelefono('')
    cargarProveedores()
  }

  function handleEdit(proveedor) {
    setEditId(proveedor.id)
    setNombre(proveedor.nombre)
    setTelefono(proveedor.telefono)
  }

  async function handleDelete(id) {
    await fetch(`${API_URL}?id=${id}`, { method: 'DELETE' })
    if (editId === id) {
      setEditId(null)
      setNombre('')
      setTelefono('')
    }
    cargarProveedores()
  }

  return (
    <div className="container mt-4">
      <h1>Proveedores</h1>

      <FormularioProveedor
        nombre={nombre}
        setNombre={setNombre}
        telefono={telefono}
        setTelefono={setTelefono}
        editId={editId}
        onSubmit={handleSubmit}
      />

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Teléfono</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {proveedores.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>{p.telefono}</td>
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

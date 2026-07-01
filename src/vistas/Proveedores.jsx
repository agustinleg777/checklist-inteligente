import { useState, useEffect } from 'react'
import { FormularioProveedor } from '../componentes/FormularioProveedor.jsx'

export function Proveedores() {
  const [proveedores, setProveedores] = useState([])
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    const datosGuardados = localStorage.getItem('proveedores')
    if (datosGuardados) {
      setProveedores(JSON.parse(datosGuardados))
    }
  }, [])

  function guardarEnStorage(lista) {
    localStorage.setItem('proveedores', JSON.stringify(lista))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!nombre.trim() || !telefono.trim()) return

    let nuevaLista

    if (editId !== null) {
      nuevaLista = proveedores.map((p) =>
        p.id === editId ? { ...p, nombre, telefono } : p
      )
      setEditId(null)
    } else {
      nuevaLista = [...proveedores, { id: Date.now(), nombre, telefono }]
    }

    setProveedores(nuevaLista)
    guardarEnStorage(nuevaLista)
    setNombre('')
    setTelefono('')
  }

  function handleEdit(proveedor) {
    setEditId(proveedor.id)
    setNombre(proveedor.nombre)
    setTelefono(proveedor.telefono)
  }

  function handleDelete(id) {
    const nuevaLista = proveedores.filter((p) => p.id !== id)
    setProveedores(nuevaLista)
    guardarEnStorage(nuevaLista)
    if (editId === id) {
      setEditId(null)
      setNombre('')
      setTelefono('')
    }
  }

  return (
    <div className="view">
      <h1>Proveedores</h1>

      <FormularioProveedor
        nombre={nombre}
        setNombre={setNombre}
        telefono={telefono}
        setTelefono={setTelefono}
        editId={editId}
        onSubmit={handleSubmit}
      />

      <table className="table">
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
                <button onClick={() => handleEdit(p)}>Editar</button>
                <button onClick={() => handleDelete(p.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

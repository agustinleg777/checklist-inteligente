import { useState, useEffect } from 'react'
import { FormularioProducto } from '../componentes/FormularioProducto.jsx'

export function Productos() {
  const [productos, setProductos] = useState([])
  const [nombre, setNombre] = useState('')
  const [stock, setStock] = useState('')
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    const datosGuardados = localStorage.getItem('productos')
    if (datosGuardados) {
      setProductos(JSON.parse(datosGuardados))
    }
  }, [])

  function guardarEnStorage(lista) {
    localStorage.setItem('productos', JSON.stringify(lista))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!nombre.trim() || !stock.toString().trim()) return

    let nuevaLista

    if (editId !== null) {
      nuevaLista = productos.map((p) =>
        p.id === editId ? { ...p, nombre, stock } : p
      )
      setEditId(null)
    } else {
      nuevaLista = [...productos, { id: Date.now(), nombre, stock }]
    }

    setProductos(nuevaLista)
    guardarEnStorage(nuevaLista)
    setNombre('')
    setStock('')
  }

  function handleEdit(producto) {
    setEditId(producto.id)
    setNombre(producto.nombre)
    setStock(producto.stock)
  }

  function handleDelete(id) {
    const nuevaLista = productos.filter((p) => p.id !== id)
    setProductos(nuevaLista)
    guardarEnStorage(nuevaLista)
    if (editId === id) {
      setEditId(null)
      setNombre('')
      setStock('')
    }
  }

  return (
    <div className="view">
      <h1>Productos</h1>

      <FormularioProducto
        nombre={nombre}
        setNombre={setNombre}
        stock={stock}
        setStock={setStock}
        editId={editId}
        onSubmit={handleSubmit}
      />

      <table className="table">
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

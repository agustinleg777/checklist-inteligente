export function FormularioProducto({ nombre, setNombre, stock, setStock, editId, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="form">
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />
      <button type="submit">{editId !== null ? 'Guardar' : 'Agregar'}</button>
    </form>
  )
}

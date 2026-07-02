export function FormularioProducto({ nombre, setNombre, stock, setStock, editId, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="row g-2 align-items-center mb-4">
      <div className="col-auto">
        <input
          type="text"
          className="form-control"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
      </div>
      <div className="col-auto">
        <input
          type="number"
          className="form-control"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        />
      </div>
      <div className="col-auto">
        <button type="submit" className="btn btn-dark">
          {editId !== null ? 'Guardar' : 'Agregar'}
        </button>
      </div>
    </form>
  )
}

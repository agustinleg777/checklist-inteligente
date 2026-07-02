export function FormularioProveedor({ nombre, setNombre, telefono, setTelefono, editId, onSubmit }) {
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
          type="text"
          className="form-control"
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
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

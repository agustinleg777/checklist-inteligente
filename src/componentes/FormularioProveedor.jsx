export function FormularioProveedor({ nombre, setNombre, telefono, setTelefono, editId, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="form">
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <input
        type="text"
        placeholder="Teléfono"
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
      />
      <button type="submit">{editId !== null ? 'Guardar' : 'Agregar'}</button>
    </form>
  )
}

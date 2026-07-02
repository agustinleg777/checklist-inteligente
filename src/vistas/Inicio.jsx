import { Link } from 'react-router-dom'

export function Inicio() {
  return (
    <div>
      {/* Carrusel de imágenes */}
      <div id="carruselInicio" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carruselInicio"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#carruselInicio"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#carruselInicio"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://placehold.co/1200x420/198754/ffffff?text=Control+de+Stock"
              className="d-block w-100"
              alt="Control de stock"
              style={{ maxHeight: '420px', objectFit: 'cover' }}
            />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
              <h5>Controlá tu stock</h5>
              <p>Llevá el registro de todos tus productos en un solo lugar.</p>
            </div>
          </div>
          <div className="carousel-item">
            <img
              src="https://placehold.co/1200x420/0d6efd/ffffff?text=Proveedores"
              className="d-block w-100"
              alt="Gestión de proveedores"
              style={{ maxHeight: '420px', objectFit: 'cover' }}
            />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
              <h5>Gestioná tus proveedores</h5>
              <p>Datos de contacto y pedidos siempre a mano.</p>
            </div>
          </div>
          <div className="carousel-item">
            <img
              src="https://placehold.co/1200x420/fd7e14/ffffff?text=Checklist+Inteligente"
              className="d-block w-100"
              alt="Checklist inteligente"
              style={{ maxHeight: '420px', objectFit: 'cover' }}
            />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
              <h5>Checklist inteligente</h5>
              <p>Organizá tu negocio de forma simple y ordenada.</p>
            </div>
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carruselInicio"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Anterior</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carruselInicio"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Siguiente</span>
        </button>
      </div>

      <div className="container my-5">
        {/* Presentación del negocio y el programa */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">
            Bienvenido a <span className="text-success">NegChecklist</span>
          </h1>
          <p className="lead text-muted col-lg-8 mx-auto">
            NegChecklist es el programa que te ayuda a llevar el control de tu negocio
            de forma simple: administrá tus productos y tus proveedores desde un solo
            panel, sin complicaciones.
          </p>
        </div>

        {/* Tarjetas con iconos */}
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 text-center shadow-sm border-0">
              <div className="card-body">
                <i className="bi bi-box-seam display-4 text-success"></i>
                <h5 className="card-title mt-3">Productos</h5>
                <p className="card-text text-muted">
                  Cargá y organizá tus productos con toda la información que necesitás.
                </p>
                <Link to="/productos" className="btn btn-outline-success btn-sm">
                  Ver productos
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 text-center shadow-sm border-0">
              <div className="card-body">
                <i className="bi bi-truck display-4 text-primary"></i>
                <h5 className="card-title mt-3">Proveedores</h5>
                <p className="card-text text-muted">
                  Mantené los datos de tus proveedores siempre actualizados y a mano.
                </p>
                <Link to="/proveedores" className="btn btn-outline-primary btn-sm">
                  Ver proveedores
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 text-center shadow-sm border-0">
              <div className="card-body">
                <i className="bi bi-check2-square display-4 text-warning"></i>
                <h5 className="card-title mt-3">Checklist Inteligente</h5>
                <p className="card-text text-muted">
                  Un panel simple para no perderte nada de la gestión diaria del negocio.
                </p>
                <span className="badge bg-warning text-dark">Próximamente</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

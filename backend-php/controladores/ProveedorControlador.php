<?php
require_once __DIR__ . '/../modelos/Proveedor.php';

/**
 * Controlador Proveedor.
 * Interpreta la solicitud HTTP, llama al Modelo y devuelve la respuesta (JSON = "Vista" de esta API).
 */
class ProveedorControlador
{
    private Proveedor $modelo;

    public function __construct()
    {
        $this->modelo = new Proveedor();
    }

    public function manejarSolicitud(string $metodo): void
    {
        switch ($metodo) {
            case 'GET':
                $this->index();
                break;
            case 'POST':
                $this->crear();
                break;
            case 'PUT':
                $this->actualizar();
                break;
            case 'DELETE':
                $this->eliminar();
                break;
            default:
                http_response_code(405);
                echo json_encode(['error' => 'Método no permitido']);
        }
    }

    private function index(): void
    {
        echo json_encode($this->modelo->obtenerTodos());
    }

    private function crear(): void
    {
        $datos = json_decode(file_get_contents('php://input'), true);
        $respuesta = $this->modelo->crear($datos['nombre'], $datos['telefono']);
        echo json_encode($respuesta);
    }

    private function actualizar(): void
    {
        $id = intval($_GET['id']);
        $datos = json_decode(file_get_contents('php://input'), true);
        $respuesta = $this->modelo->actualizar($id, $datos['nombre'], $datos['telefono']);
        echo json_encode($respuesta);
    }

    private function eliminar(): void
    {
        $id = intval($_GET['id']);
        $this->modelo->eliminar($id);
        echo json_encode(['ok' => true]);
    }
}

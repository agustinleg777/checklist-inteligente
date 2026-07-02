<?php
require_once __DIR__ . '/../config/Database.php';

/**
 * Modelo Producto.
 * Se encarga únicamente del acceso a datos de la tabla `productos`.
 */
class Producto
{
    private mysqli $conexion;

    public function __construct()
    {
        $this->conexion = Database::obtenerConexion();
    }

    public function obtenerTodos(): array
    {
        $resultado = $this->conexion->query('SELECT * FROM productos');
        $productos = [];
        while ($fila = $resultado->fetch_assoc()) {
            $productos[] = $fila;
        }
        return $productos;
    }

    public function crear(string $nombre, int $stock): array
    {
        $nombre = $this->conexion->real_escape_string($nombre);
        $this->conexion->query("INSERT INTO productos (nombre, stock) VALUES ('$nombre', $stock)");
        return ['id' => $this->conexion->insert_id, 'nombre' => $nombre, 'stock' => $stock];
    }

    public function actualizar(int $id, string $nombre, int $stock): array
    {
        $nombre = $this->conexion->real_escape_string($nombre);
        $this->conexion->query("UPDATE productos SET nombre = '$nombre', stock = $stock WHERE id = $id");
        return ['id' => $id, 'nombre' => $nombre, 'stock' => $stock];
    }

    public function eliminar(int $id): bool
    {
        $this->conexion->query("DELETE FROM productos WHERE id = $id");
        return true;
    }
}

<?php
require_once __DIR__ . '/../config/Database.php';

/**
 * Modelo Proveedor.
 * Se encarga únicamente del acceso a datos de la tabla `proveedores`.
 */
class Proveedor
{
    private mysqli $conexion;

    public function __construct()
    {
        $this->conexion = Database::obtenerConexion();
    }

    public function obtenerTodos(): array
    {
        $resultado = $this->conexion->query('SELECT * FROM proveedores');
        $proveedores = [];
        while ($fila = $resultado->fetch_assoc()) {
            $proveedores[] = $fila;
        }
        return $proveedores;
    }

    public function crear(string $nombre, string $telefono): array
    {
        $nombre = $this->conexion->real_escape_string($nombre);
        $telefono = $this->conexion->real_escape_string($telefono);
        $this->conexion->query("INSERT INTO proveedores (nombre, telefono) VALUES ('$nombre', '$telefono')");
        return ['id' => $this->conexion->insert_id, 'nombre' => $nombre, 'telefono' => $telefono];
    }

    public function actualizar(int $id, string $nombre, string $telefono): array
    {
        $nombre = $this->conexion->real_escape_string($nombre);
        $telefono = $this->conexion->real_escape_string($telefono);
        $this->conexion->query("UPDATE proveedores SET nombre = '$nombre', telefono = '$telefono' WHERE id = $id");
        return ['id' => $id, 'nombre' => $nombre, 'telefono' => $telefono];
    }

    public function eliminar(int $id): bool
    {
        $this->conexion->query("DELETE FROM proveedores WHERE id = $id");
        return true;
    }
}

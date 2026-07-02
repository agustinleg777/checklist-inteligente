<?php
/**
 * Clase de conexión a la base de datos.
 * Centraliza la conexión mysqli para que los Modelos la reutilicen.
 */
class Database
{
    private static ?mysqli $conexion = null;

    public static function obtenerConexion(): mysqli
    {
        if (self::$conexion === null) {
            self::$conexion = new mysqli('localhost', 'root', '', 'checklist_inteligente');

            if (self::$conexion->connect_error) {
                header('Content-Type: application/json');
                http_response_code(500);
                echo json_encode(['error' => 'No se pudo conectar a la base de datos']);
                exit;
            }
        }

        return self::$conexion;
    }
}

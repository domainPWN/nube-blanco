-- ============================================================
-- ProyectoCRUD1 - Esquema de base de datos
-- Ejecutar en phpMyAdmin (pestaña SQL) o cliente MySQL
-- ============================================================

CREATE DATABASE IF NOT EXISTS registro_db;
USE registro_db;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  edad INT NOT NULL,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

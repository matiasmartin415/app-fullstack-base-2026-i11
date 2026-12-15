-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Servidor: mysql-server:3306
-- Tiempo de generación: 15-12-2026 a las 19:11:16
-- Versión del servidor: 5.7.44
-- Versión de PHP: 8.3.26

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `smart_home`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `Devices`
--

CREATE TABLE `Devices` (
  `id` int(11) NOT NULL,
  `name` varchar(64) NOT NULL,
  `description` varchar(128) NOT NULL,
  `state` int(11) NOT NULL,
  `type` int(11) NOT NULL,
  `ip` varchar(15) DEFAULT NULL,
  `mac` varchar(17) DEFAULT NULL,
  `activo` int(11) DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Volcado de datos para la tabla `Devices`
--

INSERT INTO `Devices` (`id`, `name`, `description`, `state`, `type`, `ip`, `mac`, `activo`) VALUES
(1, 'Lampara 7', 'Luz living cambio 6', 1, 1, '192.168.1.181', '', 1),
(3, 'Velador', 'Velador living modi1', 0, 1, NULL, '', 1),
(4, 'Persiana 1', 'Persiana living modi', 1, 5, '192.168.1.174', '00:00:00:00:00:04', 0),
(5, 'Persiana 2', 'Persiana de la cocina', 46, 5, '192.168.1.175', '00:00:00:00:00:05', 1),
(6, 'Persiana 3', 'Persiana balcon modif1', 0, 5, '192.168.1.176', '00:00:00:00:00:06', 0),
(7, 'Porton 1', 'Porton entrada calle', 0, 4, '192.168.1.187', '0e:59:20:7d:cf:33', 0),
(8, 'Porton 2', 'interno', 1, 4, '192.168.1.188', 'd6:dd:4f:65:c5:99', 0),
(9, 'Ventilador cocina', 'techo ', 0, 2, '', '', 1),
(10, 'lampara 2', 'l', 0, 1, '', '', 0),
(14, 'ppu', 'p modif', 0, 1, '', '', 0),
(17, 'lampara baño', 'espejo', 0, 3, '192.168.1.167', '06:8b:6f:2d:6b:e4', 0),
(18, 'lampara  77', 'luz galpon', 0, 5, '', '', 1),
(19, 'Ventilador 5', 'Vent. Quincho', 0, 2, '', '', 1),
(20, 'lampara 88', 'luz baño fondo', 0, 1, '', '', 1);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `Devices`
--
ALTER TABLE `Devices`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `Devices`
--
ALTER TABLE `Devices`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

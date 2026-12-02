-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Lis 30, 2026 at 08:18 AM
-- Wersja serwera: 10.4.32-MariaDB
-- Wersja PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `message_database`
--
CREATE DATABASE IF NOT EXISTS `message_database` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `message_database`;

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `pokoje`
--

DROP TABLE IF EXISTS `pokoje`;
CREATE TABLE IF NOT EXISTS `pokoje` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `kod` char(8) NOT NULL,
  `utworzyl_id` int(11) NOT NULL,
  `nazwa` varchar(100) NOT NULL DEFAULT 'Pokój',
  `wygasa` datetime DEFAULT NULL,
  `utworzono` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `kod` (`kod`),
  KEY `utworzyl_id` (`utworzyl_id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `pokoje`
--


-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `sygnaly_p2p`
--

DROP TABLE IF EXISTS `sygnaly_p2p`;
CREATE TABLE IF NOT EXISTS `sygnaly_p2p` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `pokoj_id` int(11) NOT NULL,
  `nadawca_id` int(11) NOT NULL,
  `odbiorca_id` int(11) NOT NULL,
  `typ` enum('offer','answer','ice') NOT NULL,
  `dane` longtext NOT NULL,
  `utworzono` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `odbiorca_sygnalu` (`pokoj_id`,`odbiorca_id`,`id`),
  KEY `sygnaly_p2p_ibfk_2` (`nadawca_id`),
  KEY `sygnaly_p2p_ibfk_3` (`odbiorca_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `uczestnicy_pokoju`
--

DROP TABLE IF EXISTS `uczestnicy_pokoju`;
CREATE TABLE IF NOT EXISTS `uczestnicy_pokoju` (
  `pokoj_id` int(11) NOT NULL,
  `uzytkownik_id` int(11) NOT NULL,
  `rola` enum('host','guest') NOT NULL,
  `dolaczono` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`pokoj_id`,`uzytkownik_id`),
  UNIQUE KEY `unikalna_rola_w_pokoju` (`pokoj_id`,`rola`),
  KEY `uzytkownik_id` (`uzytkownik_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `uczestnicy_pokoju`
--



-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `ustawienia`
--

DROP TABLE IF EXISTS `ustawienia`;
CREATE TABLE IF NOT EXISTS `ustawienia` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_uzytkownika` int(11) DEFAULT NULL,
  `aktywnosc` enum('online','zaraz_wracam','nie_przeszkadzac','offline','prywatne') DEFAULT NULL,
  `motyw` tinyint(1) DEFAULT NULL,
  `powiadomienia` tinyint(1) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id_uzytkownika` (`id_uzytkownika`),
  KEY `fk_ust_uzyt` (`id_uzytkownika`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Struktura tabeli dla tabeli `uzytkownicy`
--

DROP TABLE IF EXISTS `uzytkownicy`;
CREATE TABLE IF NOT EXISTS `uzytkownicy` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `imie` varchar(255) DEFAULT NULL,
  `nazwisko` varchar(255) DEFAULT NULL,
  `data_urodzenia` date DEFAULT NULL,
  `haslo_hash` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `aktywny` tinyint(1) NOT NULL DEFAULT 1,
  `rola` enum('admin','uzytkownik','techniczny') DEFAULT 'uzytkownik',
  `ban` tinyint(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `uzytkownicy`


--
-- Constraints for dumped tables
--

--
-- Constraints for table `pokoje`
--
ALTER TABLE `pokoje`
  ADD CONSTRAINT `pokoje_ibfk_1` FOREIGN KEY (`utworzyl_id`) REFERENCES `uzytkownicy` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `sygnaly_p2p`
--
ALTER TABLE `sygnaly_p2p`
  ADD CONSTRAINT `sygnaly_p2p_ibfk_1` FOREIGN KEY (`pokoj_id`) REFERENCES `pokoje` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `sygnaly_p2p_ibfk_2` FOREIGN KEY (`nadawca_id`) REFERENCES `uzytkownicy` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `sygnaly_p2p_ibfk_3` FOREIGN KEY (`odbiorca_id`) REFERENCES `uzytkownicy` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `uczestnicy_pokoju`
--
ALTER TABLE `uczestnicy_pokoju`
  ADD CONSTRAINT `uczestnicy_pokoju_ibfk_1` FOREIGN KEY (`pokoj_id`) REFERENCES `pokoje` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `uczestnicy_pokoju_ibfk_2` FOREIGN KEY (`uzytkownik_id`) REFERENCES `uzytkownicy` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `ustawienia`
--
ALTER TABLE `ustawienia`
  ADD CONSTRAINT `fk_ust_uzyt` FOREIGN KEY (`id_uzytkownika`) REFERENCES `uzytkownicy` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : mar. 08 déc. 2026 à 15:03
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `falco_livraison`
--

-- --------------------------------------------------------

--
-- Structure de la table `affectation`
--

CREATE TABLE `affectation` (
  `id_affectation` int(10) UNSIGNED NOT NULL,
  `id_livraison` int(10) UNSIGNED NOT NULL,
  `id_livreur` int(10) UNSIGNED NOT NULL,
  `id_vehicule` int(10) UNSIGNED NOT NULL,
  `id_utilisateur_proposant` int(10) UNSIGNED DEFAULT NULL,
  `type_recuperation` enum('expediteur','depot') NOT NULL DEFAULT 'expediteur',
  `date_proposition` datetime NOT NULL DEFAULT current_timestamp(),
  `statut` enum('en_attente','acceptee','refusee','expiree','annulee') NOT NULL DEFAULT 'en_attente',
  `date_reponse` datetime DEFAULT NULL,
  `acceptee_unique` int(10) UNSIGNED GENERATED ALWAYS AS (if(`statut` = 'acceptee',`id_livraison`,NULL)) STORED
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `affectation`
--

INSERT INTO `affectation` (`id_affectation`, `id_livraison`, `id_livreur`, `id_vehicule`, `id_utilisateur_proposant`, `type_recuperation`, `date_proposition`, `statut`, `date_reponse`) VALUES
(1, 1, 1, 1, NULL, 'expediteur', '2026-11-15 13:10:25', 'acceptee', '2026-11-15 13:10:25'),
(2, 5, 3, 5, NULL, 'expediteur', '2026-11-27 13:29:34', 'acceptee', '2026-11-27 13:35:18'),
(3, 6, 3, 5, NULL, 'expediteur', '2026-11-28 19:55:33', 'acceptee', '2026-11-28 19:58:27'),
(4, 7, 5, 6, 1, 'expediteur', '2026-11-30 20:14:36', 'expiree', '2026-12-01 18:47:00'),
(5, 7, 5, 6, 1, 'expediteur', '2026-12-01 19:11:09', 'expiree', '2026-12-02 13:24:00'),
(6, 8, 5, 6, NULL, 'expediteur', '2026-12-07 19:44:41', 'annulee', '2026-12-07 19:45:58');

-- --------------------------------------------------------

--
-- Structure de la table `alerte`
--

CREATE TABLE `alerte` (
  `id_alerte` int(10) UNSIGNED NOT NULL,
  `id_livraison` int(10) UNSIGNED DEFAULT NULL,
  `id_incident` int(10) UNSIGNED DEFAULT NULL,
  `type_alerte` enum('retard','refus_mission','absence_reponse','aucun_livreur','livraison_inachevee','incident','autre') NOT NULL,
  `libelle` varchar(255) NOT NULL,
  `niveau_priorite` enum('faible','moyen','eleve') NOT NULL DEFAULT 'moyen',
  `statut` enum('nouvelle','en_cours','resolue') NOT NULL DEFAULT 'nouvelle',
  `id_responsable` int(10) UNSIGNED DEFAULT NULL,
  `date_creation` datetime NOT NULL DEFAULT current_timestamp(),
  `date_resolution` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `alerte`
--

INSERT INTO `alerte` (`id_alerte`, `id_livraison`, `id_incident`, `type_alerte`, `libelle`, `niveau_priorite`, `statut`, `id_responsable`, `date_creation`, `date_resolution`) VALUES
(1, 2, NULL, 'aucun_livreur', 'Aucun livreur disponible pour la livraison FAL-2026-000002', 'eleve', 'nouvelle', NULL, '2026-11-24 14:09:26', NULL),
(2, 3, NULL, 'aucun_livreur', 'Aucun livreur disponible pour la livraison FAL-2026-000003', 'eleve', 'nouvelle', NULL, '2026-11-24 14:27:41', NULL),
(3, 4, NULL, 'aucun_livreur', 'Aucun livreur disponible pour la livraison FAL-2026-000004', 'eleve', 'resolue', 1, '2026-11-25 16:46:29', '2026-12-07 19:24:45'),
(4, 7, NULL, 'aucun_livreur', 'Aucun livreur disponible pour la livraison FAL-2026-000007', 'eleve', 'resolue', 1, '2026-11-30 19:52:09', '2026-12-03 08:21:08'),
(5, 7, NULL, 'absence_reponse', 'Mission FAL-2026-000007 : aucune réponse de roy fianaroi dans le délai', 'moyen', 'nouvelle', NULL, '2026-12-01 18:47:00', NULL),
(6, 7, NULL, 'absence_reponse', 'Mission FAL-2026-000007 : aucune réponse de roy fianaroi dans le délai', 'moyen', 'nouvelle', NULL, '2026-12-02 13:24:00', NULL),
(7, 6, 1, 'incident', 'Incident (colis endommagé) sur FAL-2026-000006', 'moyen', 'resolue', 1, '2026-12-03 08:08:24', '2026-12-03 08:25:00'),
(8, 6, 2, 'incident', 'Incident (retard) sur FAL-2026-000006', 'faible', 'resolue', 1, '2026-12-03 14:27:38', '2026-12-03 14:34:09'),
(9, 7, 3, 'incident', 'Incident (colis endommagé) sur FAL-2026-000007', 'moyen', 'resolue', 1, '2026-12-03 14:52:09', '2026-12-03 14:54:04'),
(10, 8, 4, 'incident', 'Incident (adresse incorrecte) sur FAL-2026-000008', 'faible', 'nouvelle', NULL, '2026-12-07 19:45:36', NULL);

-- --------------------------------------------------------

--
-- Structure de la table `colis`
--

CREATE TABLE `colis` (
  `id_colis` int(10) UNSIGNED NOT NULL,
  `id_demande` int(10) UNSIGNED NOT NULL,
  `libelle` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `emballage` varchar(100) DEFAULT NULL,
  `poids_estime` decimal(8,2) NOT NULL,
  `poids_reel` decimal(8,2) DEFAULT NULL,
  `longueur` decimal(8,2) DEFAULT NULL,
  `largeur` decimal(8,2) DEFAULT NULL,
  `hauteur` decimal(8,2) DEFAULT NULL,
  `instructions` text DEFAULT NULL,
  `statut` enum('a_recuperer','recupere','livre','depose') NOT NULL DEFAULT 'a_recuperer',
  `id_depot` int(10) UNSIGNED DEFAULT NULL,
  `date_depot` datetime DEFAULT NULL,
  `id_utilisateur_depot` int(10) UNSIGNED DEFAULT NULL
) ;

--
-- Déchargement des données de la table `colis`
--

INSERT INTO `colis` (`id_colis`, `id_demande`, `libelle`, `description`, `emballage`, `poids_estime`, `poids_reel`, `longueur`, `largeur`, `hauteur`, `instructions`, `statut`, `id_depot`, `date_depot`, `id_utilisateur_depot`) VALUES
(1, 1, 'Colis de test', NULL, NULL, 2.00, 2.20, NULL, NULL, NULL, NULL, 'livre', NULL, NULL, NULL),
(2, 2, 'Boite solaire', 'Kit solaire', NULL, 0.25, NULL, 40.00, 20.00, 30.00, 'Fragile', 'a_recuperer', NULL, NULL, NULL),
(3, 3, 'qsdqf', 'qsd', NULL, 45.00, NULL, 12.00, 2.00, 45.00, 'qf', 'a_recuperer', NULL, NULL, NULL),
(4, 4, 'Colis test', 'colis test', NULL, 5.00, NULL, 40.00, 15.00, 10.00, 'test', 'a_recuperer', NULL, NULL, NULL),
(5, 5, 'boite', 'chose', NULL, 1.00, 3.20, 12.00, 12.00, 12.00, 'rien', 'livre', NULL, NULL, NULL),
(6, 6, 'PS5', 'Console de jeux', NULL, 12.00, 11.00, 20.00, 35.00, 50.00, 'rien', 'recupere', NULL, NULL, NULL),
(7, 7, 'Test colis affect', 'test', NULL, 12.00, NULL, 10.00, 10.00, 10.00, 'rien', 'a_recuperer', NULL, NULL, NULL),
(8, 8, 'Colis test gaga', 'colis de test', NULL, 5.00, NULL, 12.00, 12.00, 10.00, 'fragile', 'a_recuperer', NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Structure de la table `compte`
--

CREATE TABLE `compte` (
  `id_compte` int(10) UNSIGNED NOT NULL,
  `email` varchar(150) NOT NULL,
  `nom_utilisateur` varchar(50) NOT NULL,
  `mot_de_passe_hash` varchar(255) NOT NULL,
  `role` enum('administrateur','gestionnaire','superviseur','livreur','expediteur') NOT NULL,
  `statut` enum('actif','suspendu') NOT NULL DEFAULT 'actif',
  `mot_de_passe_temporaire` tinyint(1) NOT NULL DEFAULT 0,
  `photo_profil` varchar(255) DEFAULT NULL,
  `date_creation` datetime NOT NULL DEFAULT current_timestamp(),
  `derniere_connexion` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `compte`
--

INSERT INTO `compte` (`id_compte`, `email`, `nom_utilisateur`, `mot_de_passe_hash`, `role`, `statut`, `mot_de_passe_temporaire`, `photo_profil`, `date_creation`, `derniere_connexion`) VALUES
(1, 'admin@falco.local', 'admin', '$2b$10$qL8IRpEMZm8FERGTkP4Poubq15RKypwW7m6v/Ol2NmgOiQMODm9Dy', 'administrateur', 'actif', 0, NULL, '2026-10-28 07:28:56', '2026-12-07 19:46:21'),
(3, 'livreur.mwhslwvu@test.local', 'livreur_mwhslwvu', '$2b$10$cKr3QWVce7xMd8aoCKhCl.Wt6jZIAxwiynZIQ6j.JaahW6Wl7dAWm', 'livreur', 'suspendu', 0, NULL, '2026-11-15 13:10:22', '2026-11-15 13:10:22'),
(4, 'client.mwhslwvu@test.local', 'client_mwhslwvu', '$2b$10$Zza4DI3wjJ9uMtcOeXSv9uECrFYFHZrU0rJag5XYFCYsns/rWlQIC', 'expediteur', 'actif', 0, NULL, '2026-11-15 13:10:22', '2026-11-15 13:10:22'),
(5, 'commercant@test.com', 'Testeur', '$2b$10$aiRP1oeQMiKl1gbgtphKuO/5bTTJ8wKEQ3MzBN5vztiOIqONBrbQW', 'expediteur', 'actif', 0, NULL, '2026-11-18 12:59:52', '2026-12-07 19:42:16'),
(6, 'agrivet@gmail.com', 'Agrivet', '$2b$10$XCyl/qqh.wa/6kQKWoQ7ResT1sfeHK5ivkLfj8TLB0RVdTK0MwqpS', 'expediteur', 'actif', 0, NULL, '2026-11-18 19:57:28', NULL),
(7, 'gestionnaire@falco.local', 'gest.rakoto', '$2b$10$AfGUQPljXhWhasHLyUaDyO8S.o3fVk8v16ywosCc7hSqT.8y44gby', 'gestionnaire', 'actif', 1, NULL, '2026-11-22 13:32:52', NULL),
(8, 'livreur@falco.local', 'livreur.rabe', '$2b$10$yA.4/z2GZV1ug46Q8h0dbuza76/AB76V9A2Vy3P4Y5MJ8hKTs24/C', 'livreur', 'actif', 1, NULL, '2026-11-22 13:34:46', NULL),
(9, 'koto@gmail.com', 'koto', '$2b$10$Pjjqq/MrnPQXhWAJo5R/4.mEcAtx2rDeqKBFUBHmWeOrBHAJHQCFS', 'gestionnaire', 'actif', 0, NULL, '2026-11-23 08:45:08', '2026-11-23 13:52:57'),
(10, 'renep@gmail.com', 'rene', '$2b$10$MFBgmqy1IHCOi3TYLfVsQOnbH0R6cfJPoLbtujglAhSPS3C/co0Bu', 'livreur', 'actif', 0, NULL, '2026-11-23 08:52:39', '2026-12-02 13:31:28'),
(11, 'fetra@test.com', 'fetra', '$2b$10$Wflb8biMpYYyx5ERS8Vrq.kTnKLFnDJouMf920SYPI0xMbQctzFre', 'gestionnaire', 'actif', 0, NULL, '2026-11-23 19:10:04', '2026-12-04 14:22:32'),
(13, 'fianaroi@gmail.com', 'fianaroi', '$2b$10$/1qfbQZD3elQtxxu/exRRuEKb7mKlLOacvJjEhjkoyrf0L6coHuxy', 'livreur', 'actif', 0, NULL, '2026-11-30 19:59:15', '2026-11-30 20:09:12'),
(14, 'super@falco.local', 'super', '$2b$10$B6dyTNYQboi/3JdLP/KzK.s3w1ErUdae8oXX21znXbPlOZauq2Jkm', 'superviseur', 'actif', 0, NULL, '2026-12-07 19:26:00', '2026-12-07 19:40:36');

-- --------------------------------------------------------

--
-- Structure de la table `demande`
--

CREATE TABLE `demande` (
  `id_demande` int(10) UNSIGNED NOT NULL,
  `numero_suivi` varchar(20) NOT NULL,
  `id_expediteur` int(10) UNSIGNED NOT NULL,
  `adresse_recuperation` varchar(255) NOT NULL,
  `latitude_recuperation` decimal(9,6) NOT NULL,
  `longitude_recuperation` decimal(9,6) NOT NULL,
  `id_zone_recuperation` int(10) UNSIGNED NOT NULL,
  `adresse_livraison` varchar(255) NOT NULL,
  `latitude_livraison` decimal(9,6) NOT NULL,
  `longitude_livraison` decimal(9,6) NOT NULL,
  `distance_estimee` decimal(8,2) NOT NULL,
  `frais_estimes` decimal(12,2) NOT NULL,
  `frais_definitifs` decimal(12,2) DEFAULT NULL,
  `statut` enum('en_attente','en_cours','verifiee','validee','annulee') NOT NULL DEFAULT 'en_attente',
  `date_creation` datetime NOT NULL DEFAULT current_timestamp(),
  `date_verification` datetime DEFAULT NULL,
  `date_validation` datetime DEFAULT NULL,
  `date_annulation` datetime DEFAULT NULL,
  `motif_annulation` varchar(255) DEFAULT NULL
) ;

--
-- Déchargement des données de la table `demande`
--

INSERT INTO `demande` (`id_demande`, `numero_suivi`, `id_expediteur`, `adresse_recuperation`, `latitude_recuperation`, `longitude_recuperation`, `id_zone_recuperation`, `adresse_livraison`, `latitude_livraison`, `longitude_livraison`, `distance_estimee`, `frais_estimes`, `frais_definitifs`, `statut`, `date_creation`, `date_verification`, `date_validation`, `date_annulation`, `motif_annulation`) VALUES
(1, 'FAL-2026-000001', 1, 'Adresse A (test)', -19.690000, 47.210000, 1, 'Adresse B (test)', -19.670000, 47.230000, 9.58, 6190.00, 6230.00, 'validee', '2026-11-15 13:10:25', '2026-11-15 13:10:25', '2026-11-15 13:10:25', NULL, NULL),
(2, 'FAL-2026-000002', 2, 'Antarandolo, Tanana Ambany, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, Madagascar', -21.442418, 47.091596, 6, 'Tanambao, Tanana Ambany, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, Madagascar', -21.455974, 47.094200, 1.90, 2000.00, NULL, 'annulee', '2026-11-24 14:09:26', NULL, NULL, '2026-11-28 19:51:54', 'trop long'),
(3, 'FAL-2026-000003', 2, 'Antsororokavo, Tanana Ambany, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, 301, Madagascar', -21.438458, 47.094689, 6, 'Sendrinalina, Ialananindro, Lalangina, Haute Matsiatra, Province de Fianarantsoa, Madagascar', -21.429282, 47.146448, 6.17, 13085.00, NULL, 'annulee', '2026-11-24 14:27:41', NULL, NULL, '2026-11-24 14:28:23', 'Test iany'),
(4, 'FAL-2026-000004', 2, 'Igaga, Andrainjato Atsimo, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, 301, Madagascar', -21.460047, 47.096215, 6, 'Ambatovory, Tanana Ambony, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, Madagascar', -21.468953, 47.086350, 1.48, 2740.00, NULL, 'annulee', '2026-11-25 16:46:29', NULL, NULL, '2026-11-28 19:51:44', 'rien'),
(5, 'FAL-2026-000005', 2, 'Ankofafa Ambony, Tanana Ambany, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, Madagascar', -21.428699, 47.106882, 6, 'Tanambao, Tanana Ambany, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, Madagascar', -21.455974, 47.094200, 4.85, 3625.00, 4065.00, 'validee', '2026-11-27 13:29:34', '2026-11-27 13:38:41', '2026-11-27 13:53:10', NULL, NULL),
(6, 'FAL-2026-000006', 2, 'Anjoma, Làlana Rakotozafy Alphonse, Anjoma, Imandry, Isaha, Tanana Ambony, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, 301, Madagascar', -21.454148, 47.087956, 6, 'Ambatovory, Tanana Ambony, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, Madagascar', -21.468953, 47.086350, 2.70, 4750.00, 4550.00, 'validee', '2026-11-28 19:55:33', '2026-11-28 20:09:29', '2026-11-28 20:10:46', NULL, NULL),
(7, 'FAL-2026-000007', 2, 'Tanambao, Tanana Ambany, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, Madagascar', -21.455974, 47.094200, 6, 'Anjoma, Imandry, Isaha, Tanana Ambony, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, 301, Madagascar', -21.454318, 47.087691, 1.59, 4195.00, NULL, 'en_attente', '2026-11-30 19:52:09', NULL, NULL, NULL, NULL),
(8, 'FAL-2026-000008', 2, 'Manaotsara, Antanifotsy V, Andrainjato Avaratra, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, 301, Madagascar', -21.448513, 47.102194, 6, 'Igaga, Andrainjato Atsimo, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, 301, Madagascar', -21.460047, 47.096215, 1.98, 2990.00, NULL, 'annulee', '2026-12-07 19:44:41', NULL, NULL, '2026-12-07 19:45:58', 'addresse incorrect');

-- --------------------------------------------------------

--
-- Structure de la table `depot`
--

CREATE TABLE `depot` (
  `id_depot` int(10) UNSIGNED NOT NULL,
  `nom` varchar(100) NOT NULL,
  `adresse` varchar(255) NOT NULL,
  `latitude` decimal(9,6) NOT NULL,
  `longitude` decimal(9,6) NOT NULL,
  `statut` enum('actif','inactif') NOT NULL DEFAULT 'actif'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `depot`
--

INSERT INTO `depot` (`id_depot`, `nom`, `adresse`, `latitude`, `longitude`, `statut`) VALUES
(1, 'Dépôt Centre', 'Rue Principale', -21.452700, 47.085700, 'actif'),
(2, 'TEST Dépôt mwhslwvu', 'Adresse de test', -19.690000, 47.210000, 'actif'),
(7, 'Depot Fianarantsoa', 'Fianarantsoa Lot M301', -21.445112, 47.107497, 'actif'),
(8, 'Ambositra depot', 'Ambositra 1', -20.532602, 47.246541, 'actif');

-- --------------------------------------------------------

--
-- Structure de la table `destinataire`
--

CREATE TABLE `destinataire` (
  `id_destinataire` int(10) UNSIGNED NOT NULL,
  `id_demande` int(10) UNSIGNED NOT NULL,
  `nom` varchar(80) NOT NULL,
  `prenom` varchar(80) DEFAULT NULL,
  `telephone` varchar(20) NOT NULL,
  `est_principal` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `destinataire`
--

INSERT INTO `destinataire` (`id_destinataire`, `id_demande`, `nom`, `prenom`, `telephone`, `est_principal`) VALUES
(1, 1, 'Destinataire', NULL, '0342222222', 1),
(2, 2, 'RABENDRAINY', 'Nirina Gilbertin', '0385625568', 1),
(3, 3, 'RABENDRAINY', 'Nirina Gilbertin', '6465413', 1),
(4, 4, 'RABENDRAINY', 'Nirina Gilbertin', '0326465413', 1),
(5, 5, 'RABENDRAINY', 'Nirina Gilbertin', '0326465413', 1),
(6, 6, 'RABENDRAINY', 'Nirina Gilbertin', '0326465413', 1),
(7, 7, 'RABENDRAINY', 'Nirina Gilbertin', '0326465413', 1),
(8, 8, 'Mr jacky', 'helio', '032456789', 1);

-- --------------------------------------------------------

--
-- Structure de la table `expediteur`
--

CREATE TABLE `expediteur` (
  `id_expediteur` int(10) UNSIGNED NOT NULL,
  `id_compte` int(10) UNSIGNED NOT NULL,
  `type_expediteur` enum('client','entreprise','fournisseur','commercant') NOT NULL,
  `nom_complet` varchar(150) NOT NULL,
  `telephone` varchar(20) NOT NULL,
  `adresse` varchar(255) DEFAULT NULL,
  `secteur` varchar(100) DEFAULT NULL
) ;

--
-- Déchargement des données de la table `expediteur`
--

INSERT INTO `expediteur` (`id_expediteur`, `id_compte`, `type_expediteur`, `nom_complet`, `telephone`, `adresse`, `secteur`) VALUES
(1, 4, 'client', 'Client Test', '0341111111', NULL, NULL),
(2, 5, 'commercant', 'Commercant test', '0345678912', 'Lot 700MG', 'Poulet'),
(3, 6, 'fournisseur', 'Fournisseur', '0324567815', NULL, 'Agriculture');

-- --------------------------------------------------------

--
-- Structure de la table `historique_statut_livraison`
--

CREATE TABLE `historique_statut_livraison` (
  `id_historique` bigint(20) UNSIGNED NOT NULL,
  `id_livraison` int(10) UNSIGNED NOT NULL,
  `ancien_statut` enum('en_attente','affectee','en_cours','terminee','inachevee','annulee') DEFAULT NULL,
  `nouveau_statut` enum('en_attente','affectee','en_cours','terminee','inachevee','annulee') NOT NULL,
  `id_compte` int(10) UNSIGNED DEFAULT NULL,
  `motif` varchar(255) DEFAULT NULL,
  `date_changement` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `historique_statut_livraison`
--

INSERT INTO `historique_statut_livraison` (`id_historique`, `id_livraison`, `ancien_statut`, `nouveau_statut`, `id_compte`, `motif`, `date_changement`) VALUES
(1, 1, NULL, 'en_attente', 4, 'Création de la demande', '2026-11-15 13:10:25'),
(2, 1, 'en_attente', 'affectee', 3, 'Mission acceptée par le livreur', '2026-11-15 13:10:25'),
(3, 1, 'affectee', 'en_cours', 3, 'Colis récupéré chez l\'expéditeur', '2026-11-15 13:10:25'),
(4, 1, 'en_cours', 'terminee', 3, 'Colis remis à Destinataire (vérification : cin)', '2026-11-15 13:10:26'),
(5, 2, NULL, 'en_attente', 5, 'Création de la demande', '2026-11-24 14:09:26'),
(6, 3, NULL, 'en_attente', 5, 'Création de la demande', '2026-11-24 14:27:41'),
(7, 3, 'en_attente', 'annulee', 5, 'Test iany', '2026-11-24 14:28:23'),
(8, 4, NULL, 'en_attente', 5, 'Création de la demande', '2026-11-25 16:46:29'),
(9, 5, NULL, 'en_attente', 5, 'Création de la demande', '2026-11-27 13:29:34'),
(10, 5, 'en_attente', 'affectee', 10, 'Mission acceptée par le livreur', '2026-11-27 13:35:18'),
(11, 5, 'affectee', 'en_cours', 10, 'Colis récupéré chez l\'expéditeur', '2026-11-28 19:39:05'),
(12, 5, 'en_cours', 'terminee', 10, 'Colis remis à Nirina Gilbertin RABENDRAINY (vérification : cin)', '2026-11-28 19:48:26'),
(13, 4, 'en_attente', 'annulee', 5, 'rien', '2026-11-28 19:51:44'),
(14, 2, 'en_attente', 'annulee', 5, 'trop long', '2026-11-28 19:51:54'),
(15, 6, NULL, 'en_attente', 5, 'Création de la demande', '2026-11-28 19:55:33'),
(16, 6, 'en_attente', 'affectee', 10, 'Mission acceptée par le livreur', '2026-11-28 19:58:27'),
(17, 7, NULL, 'en_attente', 5, 'Création de la demande', '2026-11-30 19:52:09'),
(18, 6, 'affectee', 'en_cours', 10, 'Colis récupéré chez l\'expéditeur', '2026-12-02 13:36:07'),
(19, 8, NULL, 'en_attente', 5, 'Création de la demande', '2026-12-07 19:44:41'),
(20, 8, 'en_attente', 'annulee', 5, 'addresse incorrect', '2026-12-07 19:45:58');

-- --------------------------------------------------------

--
-- Structure de la table `incident`
--

CREATE TABLE `incident` (
  `id_incident` int(10) UNSIGNED NOT NULL,
  `id_livraison` int(10) UNSIGNED NOT NULL,
  `id_declarant` int(10) UNSIGNED NOT NULL,
  `type_incident` varchar(50) NOT NULL,
  `description` text NOT NULL,
  `statut` enum('nouveau','en_cours','resolu') NOT NULL DEFAULT 'nouveau',
  `id_responsable` int(10) UNSIGNED DEFAULT NULL,
  `date_creation` datetime NOT NULL DEFAULT current_timestamp(),
  `date_resolution` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `incident`
--

INSERT INTO `incident` (`id_incident`, `id_livraison`, `id_declarant`, `type_incident`, `description`, `statut`, `id_responsable`, `date_creation`, `date_resolution`) VALUES
(1, 6, 5, 'colis_endommage', 'Test', 'resolu', 1, '2026-12-03 08:08:24', '2026-12-03 08:25:00'),
(2, 6, 5, 'retard', 'La livraison a été trop en retard', 'resolu', 1, '2026-12-03 14:27:38', '2026-12-03 14:34:09'),
(3, 7, 5, 'colis_endommage', 'Le colis était casser', 'resolu', 1, '2026-12-03 14:52:09', '2026-12-03 14:54:04'),
(4, 8, 5, 'adresse_incorrecte', 'test incident', 'nouveau', NULL, '2026-12-07 19:45:36', NULL);

-- --------------------------------------------------------

--
-- Structure de la table `journal_audit`
--

CREATE TABLE `journal_audit` (
  `id_journal` bigint(20) UNSIGNED NOT NULL,
  `id_compte` int(10) UNSIGNED DEFAULT NULL,
  `action` varchar(50) NOT NULL,
  `type_objet` varchar(50) NOT NULL,
  `id_objet` bigint(20) UNSIGNED DEFAULT NULL,
  `details` varchar(255) DEFAULT NULL,
  `date_action` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `journal_audit`
--

INSERT INTO `journal_audit` (`id_journal`, `id_compte`, `action`, `type_objet`, `id_objet`, `details`, `date_action`) VALUES
(1, NULL, 'creation_compte', 'compte', 1, 'administrateur initial (script)', '2026-10-28 07:28:56'),
(2, 1, 'changement_mot_de_passe', 'compte', 1, NULL, '2026-10-28 07:58:11'),
(3, 1, 'creation', 'depot', 1, 'nom=Dépôt Centre', '2026-10-28 07:58:45'),
(4, 1, 'creation', 'compte', 2, 'role=gestionnaire', '2026-10-29 13:06:42'),
(5, 1, 'creation', 'tarif', 1, 'base=1000, km=500, kg=200', '2026-10-29 13:31:16'),
(6, 1, 'activation', 'tarif', 1, NULL, '2026-10-29 13:31:16'),
(7, 1, 'creation', 'depot', 2, 'nom=TEST Dépôt mwhslwvu', '2026-11-15 13:10:21'),
(8, 1, 'creation', 'zone', 1, 'TEST Zone mwhslwvu (TEST mwhslwvu)', '2026-11-15 13:10:21'),
(9, 1, 'creation', 'vehicule', 1, 'immatriculation=TST-MWHSLWVU', '2026-11-15 13:10:22'),
(10, 1, 'creation', 'livreur', 1, 'Livreur Test', '2026-11-15 13:10:22'),
(11, 3, 'changement_mot_de_passe', 'compte', 3, NULL, '2026-11-15 13:10:22'),
(12, 4, 'inscription', 'compte', 4, 'type_expediteur=client', '2026-11-15 13:10:22'),
(13, 4, 'creation', 'demande', 1, 'FAL-2026-000001, frais=6190', '2026-11-15 13:10:25'),
(14, NULL, 'proposition', 'affectation', 1, 'FAL-2026-000001 -> livreur 1 (automatique)', '2026-11-15 13:10:25'),
(15, 3, 'acceptation', 'affectation', 1, 'FAL-2026-000001', '2026-11-15 13:10:25'),
(16, 3, 'verification', 'demande', 1, 'FAL-2026-000001, poids=2.2 kg, frais=6230', '2026-11-15 13:10:25'),
(17, 4, 'paiement', 'demande', 1, 'FAL-2026-000001, mode=carte, echoue', '2026-11-15 13:10:25'),
(18, 4, 'paiement', 'demande', 1, 'FAL-2026-000001, mode=carte, valide', '2026-11-15 13:10:25'),
(19, 3, 'recuperation', 'livraison', 1, 'FAL-2026-000001', '2026-11-15 13:10:25'),
(20, 3, 'remise', 'livraison', 1, 'FAL-2026-000001', '2026-11-15 13:10:26'),
(21, 5, 'inscription', 'compte', 5, 'type_expediteur=commercant', '2026-11-18 12:59:52'),
(22, 5, 'modification', 'profil', 5, 'champs=nom_complet,telephone,adresse,secteur', '2026-11-18 19:32:17'),
(23, 5, 'modification', 'profil', 5, 'champs=nom_complet,telephone,adresse,secteur', '2026-11-18 19:55:56'),
(24, 6, 'inscription', 'compte', 6, 'type_expediteur=fournisseur', '2026-11-18 19:57:28'),
(25, 1, 'creation', 'depot', 3, 'nom=Dépot ankofafa', '2026-11-19 08:52:13'),
(26, 1, 'modification', 'depot', 3, 'champs=nom,adresse,latitude,longitude,statut', '2026-11-19 08:54:20'),
(27, 1, 'suppression', 'depot', 3, 'nom=Dépot ankofafa', '2026-11-19 08:55:58'),
(28, 1, 'creation', 'zone', 2, 'Zone test (Fianarantsoa)', '2026-11-19 08:57:38'),
(29, 1, 'modification', 'zone', 2, 'champs=id_depot,nom_zone,ville,description,statut', '2026-11-19 08:58:07'),
(30, 1, 'suppression', 'zone', 2, 'Zone test (Antsiarabe)', '2026-11-19 08:58:13'),
(31, 1, 'creation', 'zone', 3, 'Zone test (Antsiarabe)', '2026-11-19 09:01:33'),
(32, 1, 'modification', 'zone', 3, 'champs=id_depot,nom_zone,ville,description,statut', '2026-11-19 09:02:56'),
(33, 1, 'suppression', 'zone', 3, 'Zone test (Fianarantsoa)', '2026-11-19 09:03:36'),
(34, 1, 'creation', 'vehicule', 2, 'immatriculation=1234FE', '2026-11-19 09:05:51'),
(35, 1, 'modification', 'vehicule', 2, 'champs=id_zone,immatriculation,marque,modele,type_vehicule,carburant,capacite_poids,statut', '2026-11-19 09:07:20'),
(36, 1, 'suppression', 'vehicule', 2, 'immatriculation=7845FD', '2026-11-19 09:08:00'),
(37, 1, 'creation', 'depot', 4, 'nom=Depôt test in db', '2026-11-19 09:13:35'),
(38, 1, 'suppression', 'depot', 4, 'nom=Depôt test in db', '2026-11-19 09:15:06'),
(39, 1, 'creation', 'zone', 4, 'Zone test in db (Fianarantsoa)', '2026-11-19 09:16:00'),
(40, 1, 'creation', 'vehicule', 3, 'immatriculation=4561DB', '2026-11-19 09:18:25'),
(41, 1, 'suppression', 'vehicule', 3, 'immatriculation=4561DB', '2026-11-19 09:19:43'),
(42, 1, 'suppression', 'zone', 4, 'Zone test in db (Fianarantsoa)', '2026-11-19 09:19:49'),
(43, 1, 'creation', 'depot', 5, 'nom=Depot test', '2026-11-19 09:34:28'),
(44, 1, 'modification', 'depot', 5, 'champs=nom,adresse,latitude,longitude,statut', '2026-11-19 09:34:52'),
(45, 1, 'suppression', 'depot', 5, 'nom=Depot test full', '2026-11-19 09:35:03'),
(46, 1, 'creation', 'depot', 6, 'nom=test db', '2026-11-19 09:35:18'),
(47, 1, 'suppression', 'depot', 6, 'nom=test db', '2026-11-19 09:35:45'),
(48, 1, 'creation', 'zone', 5, 'Zone test (Fianarantsoa)', '2026-11-19 09:36:14'),
(49, 1, 'modification', 'zone', 5, 'champs=id_depot,nom_zone,ville,description,statut', '2026-11-19 09:36:42'),
(50, 1, 'suppression', 'zone', 5, 'Zone test (Tana)', '2026-11-19 09:36:51'),
(51, 1, 'creation', 'vehicule', 4, 'immatriculation=4564DF', '2026-11-19 09:37:28'),
(52, 1, 'modification', 'vehicule', 4, 'champs=id_zone,immatriculation,marque,modele,type_vehicule,carburant,capacite_poids,statut', '2026-11-19 09:37:57'),
(53, 1, 'suppression', 'vehicule', 4, 'immatriculation=4564DD', '2026-11-19 09:38:04'),
(54, 1, 'creation', 'compte', 7, 'role=gestionnaire', '2026-11-22 13:32:52'),
(55, 1, 'creation', 'livreur', 2, 'Paul Rabe', '2026-11-22 13:34:46'),
(56, 1, 'creation', 'compte', 9, 'role=gestionnaire', '2026-11-23 08:45:08'),
(57, 1, 'suppression', 'compte', 2, 'role=gestionnaire', '2026-11-23 08:47:26'),
(58, 9, 'changement_mot_de_passe', 'compte', 9, NULL, '2026-11-23 08:49:33'),
(59, 9, 'creation', 'livreur', 3, 'pepe rene', '2026-11-23 08:52:39'),
(60, 9, 'modification', 'livreur', 2, 'champs=nom,prenom,telephone,cin,permis,zones,id_vehicule', '2026-11-23 08:54:26'),
(62, 9, 'desactivation', 'livreur', 1, 'Livreur Test', '2026-11-23 08:54:53'),
(63, 1, 'modification', 'parametre', NULL, 'jour_livraison_commune : 6 -> 5', '2026-11-23 13:48:23'),
(64, 1, 'modification', 'parametre', NULL, 'jour_livraison_commune : 5 -> 6', '2026-11-23 13:48:26'),
(65, 1, 'modification', 'parametre', NULL, 'delai_reponse_livreur_min : 15 -> 10', '2026-11-23 13:48:38'),
(66, 1, 'modification', 'parametre', NULL, 'delai_reponse_livreur_min : 10 -> 15', '2026-11-23 13:51:08'),
(67, 1, 'creation', 'compte', 11, 'role=gestionnaire', '2026-11-23 19:10:04'),
(68, 11, 'changement_mot_de_passe', 'compte', 11, NULL, '2026-11-23 19:11:29'),
(69, 11, 'creation', 'livreur', 4, 'hhhhh test db', '2026-11-23 19:12:42'),
(70, 11, 'modification', 'livreur', 4, 'champs=nom,prenom,telephone,cin,permis,zones,id_vehicule', '2026-11-23 19:13:40'),
(71, 11, 'suppression', 'livreur', 4, 'hhhhh labora', '2026-11-23 19:14:07'),
(72, 1, 'creation', 'depot', 7, 'nom=Depot Fianarantsao', '2026-11-24 13:54:12'),
(73, 1, 'modification', 'depot', 7, 'champs=nom,adresse,latitude,longitude,statut', '2026-11-24 13:54:29'),
(74, 1, 'creation', 'zone', 6, 'Fianarantsoa Ville (Fianarantsoa)', '2026-11-24 14:06:59'),
(75, 5, 'creation', 'demande', 2, 'FAL-2026-000002, frais=2000', '2026-11-24 14:09:26'),
(76, 5, 'creation', 'demande', 3, 'FAL-2026-000003, frais=13085', '2026-11-24 14:27:41'),
(77, 5, 'annulation', 'demande', 3, 'FAL-2026-000003', '2026-11-24 14:28:23'),
(78, 1, 'modification', 'parametre', NULL, 'jour_livraison_commune : 6 -> 5', '2026-11-24 19:36:59'),
(79, 1, 'modification', 'parametre', NULL, 'jour_livraison_commune : 5 -> 6', '2026-11-24 19:37:11'),
(80, 1, 'modification', 'parametre', NULL, 'delai_reponse_livreur_min : 15 -> 20', '2026-11-24 19:37:41'),
(81, 1, 'modification', 'parametre', NULL, 'delai_reponse_livreur_min : 20 -> 15', '2026-11-24 19:37:47'),
(82, 1, 'modification', 'parametre', NULL, 'delai_paiement_min : 30 -> 20', '2026-11-24 19:37:53'),
(83, 1, 'modification', 'parametre', NULL, 'delai_paiement_min : 20 -> 30', '2026-11-24 19:37:58'),
(84, 5, 'creation', 'demande', 4, 'FAL-2026-000004, frais=2740', '2026-11-25 16:46:29'),
(85, 10, 'changement_mot_de_passe', 'compte', 10, NULL, '2026-11-26 19:51:26'),
(87, 1, 'desactivation', 'livreur', 1, 'Livreur Test', '2026-11-27 13:25:11'),
(88, 1, 'modification', 'livreur', 2, 'champs=nom,prenom,telephone,cin,permis,zones,id_vehicule', '2026-11-27 13:25:28'),
(89, 1, 'modification', 'livreur', 3, 'champs=nom,prenom,telephone,cin,permis,zones,id_vehicule', '2026-11-27 13:25:38'),
(90, 1, 'creation', 'vehicule', 5, 'immatriculation=FICAR', '2026-11-27 13:26:04'),
(91, 1, 'modification', 'livreur', 2, 'champs=nom,prenom,telephone,cin,permis,zones,id_vehicule', '2026-11-27 13:26:11'),
(92, 1, 'modification', 'livreur', 3, 'champs=nom,prenom,telephone,cin,permis,zones,id_vehicule', '2026-11-27 13:26:15'),
(93, 5, 'creation', 'demande', 5, 'FAL-2026-000005, frais=3625', '2026-11-27 13:29:34'),
(94, NULL, 'proposition', 'affectation', 2, 'FAL-2026-000005 -> livreur 3 (automatique)', '2026-11-27 13:29:34'),
(95, 10, 'acceptation', 'affectation', 2, 'FAL-2026-000005', '2026-11-27 13:35:18'),
(96, 10, 'verification', 'demande', 5, 'FAL-2026-000005, poids=3.2 kg, frais=4065', '2026-11-27 13:38:41'),
(97, 5, 'paiement', 'demande', 5, 'FAL-2026-000005, mode=carte, echoue', '2026-11-27 13:48:38'),
(98, 5, 'paiement', 'demande', 5, 'FAL-2026-000005, mode=mobile_money, echoue', '2026-11-27 13:50:22'),
(99, 5, 'paiement', 'demande', 5, 'FAL-2026-000005, mode=carte, valide', '2026-11-27 13:53:10'),
(100, 10, 'recuperation', 'livraison', 5, 'FAL-2026-000005', '2026-11-28 19:39:05'),
(101, 10, 'remise', 'livraison', 5, 'FAL-2026-000005', '2026-11-28 19:48:26'),
(102, 5, 'annulation', 'demande', 4, 'FAL-2026-000004', '2026-11-28 19:51:44'),
(103, 5, 'annulation', 'demande', 2, 'FAL-2026-000002', '2026-11-28 19:51:54'),
(104, 5, 'creation', 'demande', 6, 'FAL-2026-000006, frais=4750', '2026-11-28 19:55:33'),
(105, NULL, 'proposition', 'affectation', 3, 'FAL-2026-000006 -> livreur 3 (automatique)', '2026-11-28 19:55:33'),
(106, 10, 'acceptation', 'affectation', 3, 'FAL-2026-000006', '2026-11-28 19:58:27'),
(107, 10, 'verification', 'demande', 6, 'FAL-2026-000006, poids=11 kg, frais=4550', '2026-11-28 20:09:29'),
(108, 5, 'paiement', 'demande', 6, 'FAL-2026-000006, mode=carte, valide', '2026-11-28 20:10:46'),
(109, 5, 'creation', 'demande', 7, 'FAL-2026-000007, frais=4195', '2026-11-30 19:52:09'),
(110, 1, 'creation', 'livreur', 5, 'roy fianaroi', '2026-11-30 19:59:15'),
(111, 1, 'modification', 'livreur', 5, 'champs=nom,prenom,telephone,cin,permis,zones,id_vehicule', '2026-11-30 20:00:28'),
(112, 1, 'modification', 'livreur', 2, 'champs=nom,prenom,telephone,cin,permis,zones,id_vehicule', '2026-11-30 20:06:47'),
(113, 1, 'modification', 'livreur', 2, 'champs=nom,prenom,telephone,cin,permis,zones,id_vehicule', '2026-11-30 20:06:53'),
(114, 13, 'changement_mot_de_passe', 'compte', 13, NULL, '2026-11-30 20:12:05'),
(115, 1, 'creation', 'vehicule', 6, 'immatriculation=FICAR 2', '2026-11-30 20:14:20'),
(116, 1, 'modification', 'livreur', 5, 'champs=nom,prenom,telephone,cin,permis,zones,id_vehicule', '2026-11-30 20:14:32'),
(117, 1, 'proposition', 'affectation', 4, 'FAL-2026-000007 -> livreur 5 (manuelle)', '2026-11-30 20:14:36'),
(118, NULL, 'expiration', 'affectation', 4, 'FAL-2026-000007', '2026-12-01 18:47:00'),
(119, 1, 'proposition', 'affectation', 5, 'FAL-2026-000007 -> livreur 5 (manuelle)', '2026-12-01 19:11:09'),
(120, NULL, 'expiration', 'affectation', 5, 'FAL-2026-000007', '2026-12-02 13:24:00'),
(121, 10, 'recuperation', 'livraison', 6, 'FAL-2026-000006', '2026-12-02 13:36:07'),
(122, 5, 'creation', 'incident', 1, 'FAL-2026-000006 : colis_endommage', '2026-12-03 08:08:24'),
(123, 1, 'prise_en_charge', 'alerte', 4, NULL, '2026-12-03 08:20:32'),
(124, 1, 'resolution', 'alerte', 4, NULL, '2026-12-03 08:21:08'),
(125, 1, 'prise_en_charge', 'incident', 1, 'FAL-2026-000006', '2026-12-03 08:24:26'),
(126, 1, 'resolution', 'incident', 1, 'FAL-2026-000006', '2026-12-03 08:25:00'),
(127, 5, 'creation', 'incident', 2, 'FAL-2026-000006 : retard', '2026-12-03 14:27:38'),
(128, 1, 'prise_en_charge', 'incident', 2, 'FAL-2026-000006', '2026-12-03 14:32:46'),
(129, 1, 'resolution', 'incident', 2, 'FAL-2026-000006', '2026-12-03 14:34:09'),
(130, 5, 'creation', 'incident', 3, 'FAL-2026-000007 : colis_endommage', '2026-12-03 14:52:09'),
(131, 1, 'prise_en_charge', 'incident', 3, 'FAL-2026-000007', '2026-12-03 14:53:28'),
(132, 1, 'resolution', 'incident', 3, 'FAL-2026-000007', '2026-12-03 14:54:04'),
(133, 1, 'prise_en_charge', 'alerte', 3, NULL, '2026-12-07 19:24:40'),
(134, 1, 'resolution', 'alerte', 3, NULL, '2026-12-07 19:24:45'),
(135, 1, 'creation', 'compte', 14, 'role=superviseur', '2026-12-07 19:26:00'),
(136, 1, 'creation', 'livreur', 6, 'test demo livreur', '2026-12-07 19:28:00'),
(137, 1, 'modification', 'livreur', 6, 'champs=nom,prenom,telephone,cin,permis,zones,id_vehicule', '2026-12-07 19:29:06'),
(138, 1, 'suppression', 'livreur', 6, 'test demo livar', '2026-12-07 19:29:58'),
(139, 1, 'creation', 'vehicule', 7, 'immatriculation=4588FE', '2026-12-07 19:30:49'),
(140, 1, 'modification', 'vehicule', 7, 'champs=id_zone,immatriculation,marque,modele,type_vehicule,carburant,capacite_poids,statut', '2026-12-07 19:31:32'),
(141, 1, 'suppression', 'vehicule', 7, 'immatriculation=TESTV3', '2026-12-07 19:31:41'),
(142, 1, 'creation', 'depot', 8, 'nom=Ambositra depot', '2026-12-07 19:33:51'),
(143, 1, 'modification', 'depot', 8, 'champs=nom,adresse,latitude,longitude,statut', '2026-12-07 19:34:01'),
(144, 1, 'creation', 'zone', 7, 'Ambositra (Ambositra)', '2026-12-07 19:35:32'),
(145, 1, 'modification', 'parametre', NULL, 'jour_livraison_commune : 6 -> 5', '2026-12-07 19:37:41'),
(146, 1, 'modification', 'parametre', NULL, 'jour_livraison_commune : 5 -> 6', '2026-12-07 19:37:48'),
(147, 1, 'modification', 'parametre', NULL, 'delai_reponse_livreur_min : 15 -> 20', '2026-12-07 19:37:55'),
(148, 1, 'modification', 'parametre', NULL, 'delai_reponse_livreur_min : 20 -> 15', '2026-12-07 19:38:25'),
(149, 14, 'changement_mot_de_passe', 'compte', 14, NULL, '2026-12-07 19:40:58'),
(150, 5, 'creation', 'demande', 8, 'FAL-2026-000008, frais=2990', '2026-12-07 19:44:41'),
(151, NULL, 'proposition', 'affectation', 6, 'FAL-2026-000008 -> livreur 5 (automatique)', '2026-12-07 19:44:41'),
(152, 5, 'creation', 'incident', 4, 'FAL-2026-000008 : adresse_incorrecte', '2026-12-07 19:45:36'),
(153, 5, 'annulation', 'demande', 8, 'FAL-2026-000008', '2026-12-07 19:45:58');

-- --------------------------------------------------------

--
-- Structure de la table `livraison`
--

CREATE TABLE `livraison` (
  `id_livraison` int(10) UNSIGNED NOT NULL,
  `id_demande` int(10) UNSIGNED NOT NULL,
  `statut` enum('en_attente','affectee','en_cours','terminee','inachevee','annulee') NOT NULL DEFAULT 'en_attente',
  `date_creation` datetime NOT NULL DEFAULT current_timestamp(),
  `date_affectation` datetime DEFAULT NULL,
  `date_debut` datetime DEFAULT NULL,
  `date_fin` datetime DEFAULT NULL,
  `motif_inachevement` varchar(255) DEFAULT NULL,
  `date_reprogrammation` date DEFAULT NULL,
  `id_destinataire_recepteur` int(10) UNSIGNED DEFAULT NULL,
  `methode_verification` enum('cin','telephone') DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `livraison`
--

INSERT INTO `livraison` (`id_livraison`, `id_demande`, `statut`, `date_creation`, `date_affectation`, `date_debut`, `date_fin`, `motif_inachevement`, `date_reprogrammation`, `id_destinataire_recepteur`, `methode_verification`) VALUES
(1, 1, 'terminee', '2026-11-15 13:10:25', '2026-11-15 13:10:25', '2026-11-15 13:10:25', '2026-11-15 13:10:26', NULL, NULL, 1, 'cin'),
(2, 2, 'annulee', '2026-11-24 14:09:26', NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(3, 3, 'annulee', '2026-11-24 14:27:41', NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(4, 4, 'annulee', '2026-11-25 16:46:29', NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(5, 5, 'terminee', '2026-11-27 13:29:34', '2026-11-27 13:35:18', '2026-11-28 19:39:05', '2026-11-28 19:48:26', NULL, NULL, 5, 'cin'),
(6, 6, 'en_cours', '2026-11-28 19:55:33', '2026-11-28 19:58:27', '2026-12-02 13:36:07', NULL, NULL, NULL, NULL, NULL),
(7, 7, 'en_attente', '2026-11-30 19:52:09', NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(8, 8, 'annulee', '2026-12-07 19:44:41', NULL, NULL, NULL, NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Structure de la table `livreur`
--

CREATE TABLE `livreur` (
  `id_livreur` int(10) UNSIGNED NOT NULL,
  `id_compte` int(10) UNSIGNED NOT NULL,
  `nom` varchar(80) NOT NULL,
  `prenom` varchar(80) NOT NULL,
  `telephone` varchar(20) NOT NULL,
  `cin` varchar(20) NOT NULL,
  `disponibilite` enum('libre','occupe','hors_service') NOT NULL DEFAULT 'libre',
  `id_vehicule` int(10) UNSIGNED DEFAULT NULL,
  `derniere_latitude` decimal(9,6) DEFAULT NULL,
  `derniere_longitude` decimal(9,6) DEFAULT NULL,
  `date_derniere_position` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `livreur`
--

INSERT INTO `livreur` (`id_livreur`, `id_compte`, `nom`, `prenom`, `telephone`, `cin`, `disponibilite`, `id_vehicule`, `derniere_latitude`, `derniere_longitude`, `date_derniere_position`) VALUES
(1, 3, 'Test', 'Livreur', '0340000001', 'CINMWHSLWVU', 'hors_service', 1, -19.690000, 47.210000, '2026-11-15 13:10:25'),
(2, 8, 'Rabe', 'Paul', '0344444444', '123456798', 'libre', 5, NULL, NULL, NULL),
(3, 10, 'rene', 'pepe', '0321025656', '798456456123', 'occupe', 5, -21.448000, 47.090000, '2026-12-02 14:25:36'),
(5, 13, 'fianaroi', 'roy', '0375625588', '79789432134', 'libre', 6, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Structure de la table `livreur_permis`
--

CREATE TABLE `livreur_permis` (
  `id_livreur` int(10) UNSIGNED NOT NULL,
  `categorie` varchar(5) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `livreur_permis`
--

INSERT INTO `livreur_permis` (`id_livreur`, `categorie`) VALUES
(1, 'B'),
(2, 'A'),
(2, 'B'),
(3, 'A'),
(3, 'B'),
(5, 'A'),
(5, 'B'),
(5, 'C');

-- --------------------------------------------------------

--
-- Structure de la table `livreur_zone`
--

CREATE TABLE `livreur_zone` (
  `id_livreur` int(10) UNSIGNED NOT NULL,
  `id_zone` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `livreur_zone`
--

INSERT INTO `livreur_zone` (`id_livreur`, `id_zone`) VALUES
(1, 1),
(2, 6),
(3, 6),
(5, 6);

-- --------------------------------------------------------

--
-- Structure de la table `notification`
--

CREATE TABLE `notification` (
  `id_notification` bigint(20) UNSIGNED NOT NULL,
  `id_compte` int(10) UNSIGNED NOT NULL,
  `type` varchar(50) NOT NULL,
  `libelle` varchar(255) NOT NULL,
  `id_livraison` int(10) UNSIGNED DEFAULT NULL,
  `statut` enum('non_lue','lue') NOT NULL DEFAULT 'non_lue',
  `date_creation` datetime NOT NULL DEFAULT current_timestamp(),
  `date_lecture` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `notification`
--

INSERT INTO `notification` (`id_notification`, `id_compte`, `type`, `libelle`, `id_livraison`, `statut`, `date_creation`, `date_lecture`) VALUES
(1, 3, 'mission_proposee', 'Nouvelle mission FAL-2026-000001 : récupération à Adresse A (test)', 1, 'non_lue', '2026-11-15 13:10:25', NULL),
(2, 4, 'changement_statut', 'Un livreur a été affecté à votre livraison FAL-2026-000001', 1, 'non_lue', '2026-11-15 13:10:25', NULL),
(3, 4, 'colis_verifie', 'Colis vérifié (FAL-2026-000001) : montant définitif 6 230 Ar, à payer dans les 30 minutes', 1, 'non_lue', '2026-11-15 13:10:25', NULL),
(4, 3, 'paiement_valide', 'Paiement validé pour FAL-2026-000001 : vous pouvez récupérer le colis', 1, 'non_lue', '2026-11-15 13:10:25', NULL),
(5, 4, 'changement_statut', 'Votre colis (FAL-2026-000001) est en cours de livraison', 1, 'non_lue', '2026-11-15 13:10:25', NULL),
(6, 4, 'changement_statut', 'Votre colis (FAL-2026-000001) a été livré', 1, 'non_lue', '2026-11-15 13:10:26', NULL),
(7, 10, 'mission_proposee', 'Nouvelle mission FAL-2026-000005 : récupération à Ankofafa Ambony, Tanana Ambany, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, Madagascar', 5, 'non_lue', '2026-11-27 13:29:34', NULL),
(8, 5, 'changement_statut', 'Un livreur a été affecté à votre livraison FAL-2026-000005', 5, 'lue', '2026-11-27 13:35:18', '2026-11-27 13:51:38'),
(9, 5, 'colis_verifie', 'Colis vérifié (FAL-2026-000005) : montant définitif 4 065 Ar, à payer dans les 30 minutes', 5, 'lue', '2026-11-27 13:38:41', '2026-11-27 13:51:38'),
(10, 10, 'paiement_valide', 'Paiement validé pour FAL-2026-000005 : vous pouvez récupérer le colis', 5, 'non_lue', '2026-11-27 13:53:10', NULL),
(11, 5, 'changement_statut', 'Votre colis (FAL-2026-000005) est en cours de livraison', 5, 'lue', '2026-11-28 19:39:05', '2026-11-28 19:45:50'),
(12, 5, 'changement_statut', 'Votre colis (FAL-2026-000005) a été livré', 5, 'lue', '2026-11-28 19:48:26', '2026-11-28 19:50:24'),
(13, 10, 'mission_proposee', 'Nouvelle mission FAL-2026-000006 : récupération à Anjoma, Làlana Rakotozafy Alphonse, Anjoma, Imandry, Isaha, Tanana Ambony, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, 301, Madagascar', 6, 'non_lue', '2026-11-28 19:55:33', NULL),
(14, 5, 'changement_statut', 'Un livreur a été affecté à votre livraison FAL-2026-000006', 6, 'lue', '2026-11-28 19:58:27', '2026-11-28 20:02:10'),
(15, 5, 'colis_verifie', 'Colis vérifié (FAL-2026-000006) : montant définitif 4 550 Ar, à payer dans les 30 minutes', 6, 'lue', '2026-11-28 20:09:29', '2026-11-28 20:11:11'),
(16, 10, 'paiement_valide', 'Paiement validé pour FAL-2026-000006 : vous pouvez récupérer le colis', 6, 'non_lue', '2026-11-28 20:10:46', NULL),
(17, 13, 'mission_proposee', 'Nouvelle mission FAL-2026-000007 : récupération à Tanambao, Tanana Ambany, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, Madagascar', 7, 'non_lue', '2026-11-30 20:14:36', NULL),
(18, 1, 'alerte', 'Mission FAL-2026-000007 : aucune réponse de roy fianaroi dans le délai', 7, 'lue', '2026-12-01 18:47:00', '2026-12-01 18:49:34'),
(19, 7, 'alerte', 'Mission FAL-2026-000007 : aucune réponse de roy fianaroi dans le délai', 7, 'non_lue', '2026-12-01 18:47:00', NULL),
(20, 9, 'alerte', 'Mission FAL-2026-000007 : aucune réponse de roy fianaroi dans le délai', 7, 'non_lue', '2026-12-01 18:47:00', NULL),
(21, 11, 'alerte', 'Mission FAL-2026-000007 : aucune réponse de roy fianaroi dans le délai', 7, 'non_lue', '2026-12-01 18:47:00', NULL),
(22, 13, 'mission_expiree', 'La proposition de mission FAL-2026-000007 a expiré', 7, 'non_lue', '2026-12-01 18:47:00', NULL),
(23, 13, 'mission_proposee', 'Nouvelle mission FAL-2026-000007 : récupération à Tanambao, Tanana Ambany, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, Madagascar', 7, 'non_lue', '2026-12-01 19:11:09', NULL),
(24, 1, 'alerte', 'Mission FAL-2026-000007 : aucune réponse de roy fianaroi dans le délai', 7, 'lue', '2026-12-02 13:24:00', '2026-12-02 13:32:22'),
(25, 7, 'alerte', 'Mission FAL-2026-000007 : aucune réponse de roy fianaroi dans le délai', 7, 'non_lue', '2026-12-02 13:24:00', NULL),
(26, 9, 'alerte', 'Mission FAL-2026-000007 : aucune réponse de roy fianaroi dans le délai', 7, 'non_lue', '2026-12-02 13:24:00', NULL),
(27, 11, 'alerte', 'Mission FAL-2026-000007 : aucune réponse de roy fianaroi dans le délai', 7, 'non_lue', '2026-12-02 13:24:00', NULL),
(28, 13, 'mission_expiree', 'La proposition de mission FAL-2026-000007 a expiré', 7, 'non_lue', '2026-12-02 13:24:00', NULL),
(29, 5, 'changement_statut', 'Votre colis (FAL-2026-000006) est en cours de livraison', 6, 'lue', '2026-12-02 13:36:07', '2026-12-03 14:30:12'),
(30, 7, 'incident', 'Nouvel incident (colis endommagé) sur FAL-2026-000006 : Test', 6, 'non_lue', '2026-12-03 08:08:24', NULL),
(31, 9, 'incident', 'Nouvel incident (colis endommagé) sur FAL-2026-000006 : Test', 6, 'non_lue', '2026-12-03 08:08:24', NULL),
(32, 11, 'incident', 'Nouvel incident (colis endommagé) sur FAL-2026-000006 : Test', 6, 'non_lue', '2026-12-03 08:08:24', NULL),
(33, 5, 'incident', 'Votre incident sur FAL-2026-000006 est pris en charge', 6, 'lue', '2026-12-03 08:24:26', '2026-12-03 14:30:11'),
(34, 5, 'incident', 'Votre incident sur FAL-2026-000006 est résolu', 6, 'lue', '2026-12-03 08:25:00', '2026-12-03 14:30:09'),
(35, 7, 'incident', 'Nouvel incident (retard) sur FAL-2026-000006 : La livraison a été trop en retard', 6, 'non_lue', '2026-12-03 14:27:38', NULL),
(36, 9, 'incident', 'Nouvel incident (retard) sur FAL-2026-000006 : La livraison a été trop en retard', 6, 'non_lue', '2026-12-03 14:27:38', NULL),
(37, 11, 'incident', 'Nouvel incident (retard) sur FAL-2026-000006 : La livraison a été trop en retard', 6, 'non_lue', '2026-12-03 14:27:38', NULL),
(38, 5, 'incident', 'Votre incident sur FAL-2026-000006 est pris en charge', 6, 'lue', '2026-12-03 14:32:46', '2026-12-07 19:46:10'),
(39, 5, 'incident', 'Votre incident sur FAL-2026-000006 est résolu', 6, 'lue', '2026-12-03 14:34:09', '2026-12-07 19:46:10'),
(40, 7, 'incident', 'Nouvel incident (colis endommagé) sur FAL-2026-000007 : Le colis était casser', 7, 'non_lue', '2026-12-03 14:52:09', NULL),
(41, 9, 'incident', 'Nouvel incident (colis endommagé) sur FAL-2026-000007 : Le colis était casser', 7, 'non_lue', '2026-12-03 14:52:09', NULL),
(42, 11, 'incident', 'Nouvel incident (colis endommagé) sur FAL-2026-000007 : Le colis était casser', 7, 'non_lue', '2026-12-03 14:52:09', NULL),
(43, 5, 'incident', 'Votre incident sur FAL-2026-000007 est pris en charge', 7, 'lue', '2026-12-03 14:53:28', '2026-12-07 19:46:10'),
(44, 5, 'incident', 'Votre incident sur FAL-2026-000007 est résolu', 7, 'lue', '2026-12-03 14:54:04', '2026-12-07 19:46:05'),
(45, 13, 'mission_proposee', 'Nouvelle mission FAL-2026-000008 : récupération à Manaotsara, Antanifotsy V, Andrainjato Avaratra, Fianarantsoa, Haute Matsiatra, Province de Fianarantsoa, 301, Madagascar', 8, 'non_lue', '2026-12-07 19:44:41', NULL),
(46, 7, 'incident', 'Nouvel incident (adresse incorrecte) sur FAL-2026-000008 : test incident', 8, 'non_lue', '2026-12-07 19:45:36', NULL),
(47, 9, 'incident', 'Nouvel incident (adresse incorrecte) sur FAL-2026-000008 : test incident', 8, 'non_lue', '2026-12-07 19:45:36', NULL),
(48, 11, 'incident', 'Nouvel incident (adresse incorrecte) sur FAL-2026-000008 : test incident', 8, 'non_lue', '2026-12-07 19:45:36', NULL),
(49, 14, 'alerte', 'Alerte : incident (adresse incorrecte) sur FAL-2026-000008', 8, 'non_lue', '2026-12-07 19:45:36', NULL);

-- --------------------------------------------------------

--
-- Structure de la table `paiement`
--

CREATE TABLE `paiement` (
  `id_paiement` int(10) UNSIGNED NOT NULL,
  `id_demande` int(10) UNSIGNED NOT NULL,
  `montant` decimal(12,2) NOT NULL,
  `mode_paiement` enum('carte','mobile_money') NOT NULL,
  `statut` enum('en_cours','valide','echoue','annule') NOT NULL DEFAULT 'en_cours',
  `carte_derniers_chiffres` char(4) DEFAULT NULL,
  `titulaire_carte` varchar(100) DEFAULT NULL,
  `operateur_mobile` varchar(50) DEFAULT NULL,
  `numero_payeur` varchar(20) DEFAULT NULL,
  `reference_paiement` varchar(40) NOT NULL,
  `numero_recu` varchar(40) DEFAULT NULL,
  `motif_echec` varchar(255) DEFAULT NULL,
  `date_creation` datetime NOT NULL DEFAULT current_timestamp(),
  `date_paiement` datetime DEFAULT NULL,
  `valide_unique` int(10) UNSIGNED GENERATED ALWAYS AS (if(`statut` = 'valide',`id_demande`,NULL)) STORED
) ;

--
-- Déchargement des données de la table `paiement`
--

INSERT INTO `paiement` (`id_paiement`, `id_demande`, `montant`, `mode_paiement`, `statut`, `carte_derniers_chiffres`, `titulaire_carte`, `operateur_mobile`, `numero_payeur`, `reference_paiement`, `numero_recu`, `motif_echec`, `date_creation`, `date_paiement`) VALUES
(1, 1, 6230.00, 'carte', 'echoue', '1112', 'Client Test', NULL, NULL, 'PAY-20261115-79935401', NULL, 'Numéro de carte invalide', '2026-11-15 13:10:25', NULL),
(2, 1, 6230.00, 'carte', 'valide', '1111', 'Client Test', NULL, NULL, 'PAY-20261115-B78EA8D5', 'REC-2026-000002', NULL, '2026-11-15 13:10:25', '2026-11-15 13:10:25'),
(3, 5, 4065.00, 'carte', 'echoue', '0002', 'Jean Rakoto', NULL, NULL, 'PAY-20261127-6B16BCFD', NULL, 'Paiement refusé par la banque (carte de test)', '2026-11-27 13:48:38', NULL),
(4, 5, 4065.00, 'mobile_money', 'echoue', NULL, NULL, 'Orange Money', '034****67', 'PAY-20261127-193C95CB', NULL, 'Ce numéro n\'est pas un numéro Orange Money', '2026-11-27 13:50:22', NULL),
(5, 5, 4065.00, 'carte', 'valide', '1111', 'Jean Rakoto', NULL, NULL, 'PAY-20261127-5FBCADDA', 'REC-2026-000005', NULL, '2026-11-27 13:53:10', '2026-11-27 13:53:10'),
(6, 6, 4550.00, 'carte', 'valide', '7897', 'Rabe test', NULL, NULL, 'PAY-20261128-24DAD6B7', 'REC-2026-000006', NULL, '2026-11-28 20:10:46', '2026-11-28 20:10:46');

-- --------------------------------------------------------

--
-- Structure de la table `parametre`
--

CREATE TABLE `parametre` (
  `cle` varchar(50) NOT NULL,
  `valeur` varchar(255) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `date_modification` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `parametre`
--

INSERT INTO `parametre` (`cle`, `valeur`, `description`, `date_modification`) VALUES
('delai_paiement_min', '30', 'Minutes laissées à l\'expéditeur pour payer après vérification du colis, avant annulation', '2026-11-24 19:37:58'),
('delai_reponse_livreur_min', '15', 'Minutes sans réponse avant expiration d\'une proposition de mission', '2026-12-07 19:38:25'),
('jour_livraison_commune', '6', 'Jour de la semaine (1=lundi ... 7=dimanche) de redistribution des livraisons inachevées', '2026-12-07 19:37:48');

-- --------------------------------------------------------

--
-- Structure de la table `position_gps`
--

CREATE TABLE `position_gps` (
  `id_position` bigint(20) UNSIGNED NOT NULL,
  `id_livreur` int(10) UNSIGNED NOT NULL,
  `id_livraison` int(10) UNSIGNED DEFAULT NULL,
  `latitude` decimal(9,6) NOT NULL,
  `longitude` decimal(9,6) NOT NULL,
  `date_enregistrement` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `position_gps`
--

INSERT INTO `position_gps` (`id_position`, `id_livreur`, `id_livraison`, `latitude`, `longitude`, `date_enregistrement`) VALUES
(1, 1, 1, -19.690000, 47.210000, '2026-11-15 13:10:25'),
(2, 3, 6, -21.429000, 47.106500, '2026-12-02 13:40:17'),
(3, 3, 6, -21.440000, 47.100000, '2026-12-02 13:48:25'),
(4, 3, 6, -21.450000, 47.095000, '2026-12-02 13:49:26'),
(5, 3, 6, -21.453000, 47.088000, '2026-12-02 14:22:16'),
(6, 3, 6, -21.448000, 47.090000, '2026-12-02 14:25:36');

-- --------------------------------------------------------

--
-- Structure de la table `tarif`
--

CREATE TABLE `tarif` (
  `id_tarif` int(10) UNSIGNED NOT NULL,
  `frais_base` decimal(12,2) NOT NULL,
  `prix_par_km` decimal(12,2) NOT NULL,
  `prix_par_kg` decimal(12,2) NOT NULL,
  `actif` tinyint(1) NOT NULL DEFAULT 0,
  `date_creation` datetime NOT NULL DEFAULT current_timestamp(),
  `id_utilisateur` int(10) UNSIGNED DEFAULT NULL,
  `actif_unique` tinyint(4) GENERATED ALWAYS AS (if(`actif` = 1,1,NULL)) STORED
) ;

--
-- Déchargement des données de la table `tarif`
--

INSERT INTO `tarif` (`id_tarif`, `frais_base`, `prix_par_km`, `prix_par_kg`, `actif`, `date_creation`, `id_utilisateur`) VALUES
(1, 1000.00, 500.00, 200.00, 1, '2026-10-29 13:31:16', 1);

-- --------------------------------------------------------

--
-- Structure de la table `utilisateur_interne`
--

CREATE TABLE `utilisateur_interne` (
  `id_utilisateur` int(10) UNSIGNED NOT NULL,
  `id_compte` int(10) UNSIGNED NOT NULL,
  `nom` varchar(80) NOT NULL,
  `prenom` varchar(80) NOT NULL,
  `telephone` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `utilisateur_interne`
--

INSERT INTO `utilisateur_interne` (`id_utilisateur`, `id_compte`, `nom`, `prenom`, `telephone`) VALUES
(1, 1, 'Administrateur', 'Falco', '0000000000'),
(3, 7, 'Rakoto', 'Jean', '0341234567'),
(4, 9, 'Koto', 'Laberos', '033564890'),
(5, 11, 'fetra', 'folo', '0332156710'),
(6, 14, 'Super', 'Josh', '034560223');

-- --------------------------------------------------------

--
-- Structure de la table `vehicule`
--

CREATE TABLE `vehicule` (
  `id_vehicule` int(10) UNSIGNED NOT NULL,
  `id_zone` int(10) UNSIGNED NOT NULL,
  `immatriculation` varchar(20) NOT NULL,
  `marque` varchar(50) NOT NULL,
  `modele` varchar(50) NOT NULL,
  `type_vehicule` varchar(30) NOT NULL,
  `carburant` enum('essence','diesel','electrique','hybride','autre') NOT NULL,
  `capacite_poids` decimal(8,2) NOT NULL,
  `statut` enum('disponible','en_service','en_maintenance','hors_service') NOT NULL DEFAULT 'disponible'
) ;

--
-- Déchargement des données de la table `vehicule`
--

INSERT INTO `vehicule` (`id_vehicule`, `id_zone`, `immatriculation`, `marque`, `modele`, `type_vehicule`, `carburant`, `capacite_poids`, `statut`) VALUES
(1, 1, 'TST-MWHSLWVU', 'Test', 'Test', 'moto', 'essence', 50.00, 'disponible'),
(5, 6, 'FICAR', 'ficar', 'ficar', 'moto', 'electrique', 20.00, 'en_service'),
(6, 6, 'FICAR 2', 'ficar', 'ficar', 'moto', 'diesel', 20.00, 'disponible');

-- --------------------------------------------------------

--
-- Structure de la table `zone`
--

CREATE TABLE `zone` (
  `id_zone` int(10) UNSIGNED NOT NULL,
  `id_depot` int(10) UNSIGNED NOT NULL,
  `nom_zone` varchar(100) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `ville` varchar(100) NOT NULL,
  `limites_geographiques` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`limites_geographiques`)),
  `statut` enum('active','inactive') NOT NULL DEFAULT 'active'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `zone`
--

INSERT INTO `zone` (`id_zone`, `id_depot`, `nom_zone`, `description`, `ville`, `limites_geographiques`, `statut`) VALUES
(1, 2, 'TEST Zone mwhslwvu', NULL, 'TEST mwhslwvu', '{\"type\":\"Polygon\",\"coordinates\":[[[47.2,-19.7],[47.24,-19.7],[47.24,-19.66],[47.2,-19.66],[47.2,-19.7]]]}', 'active'),
(6, 7, 'Fianarantsoa Ville', 'Ville de Fianarantsoa', 'Fianarantsoa', '{\"type\":\"Polygon\",\"coordinates\":[[[47.084351,-21.41702],[47.042824,-21.453133],[47.043167,-21.494027],[47.111807,-21.485722],[47.149215,-21.459204],[47.163973,-21.430124],[47.135144,-21.415422],[47.084351,-21.41702]]]}', 'active'),
(7, 8, 'Ambositra', 'Ville ambositra', 'Ambositra', '{\"type\":\"Polygon\",\"coordinates\":[[[47.235646,-20.529354],[47.232386,-20.541652],[47.25109,-20.543661],[47.256066,-20.530882],[47.254608,-20.526943],[47.244398,-20.524773],[47.235646,-20.529354]]]}', 'active');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `affectation`
--
ALTER TABLE `affectation`
  ADD PRIMARY KEY (`id_affectation`),
  ADD UNIQUE KEY `uq_affectation_une_acceptee` (`acceptee_unique`),
  ADD KEY `idx_affectation_livraison_statut` (`id_livraison`,`statut`),
  ADD KEY `idx_affectation_livreur` (`id_livreur`),
  ADD KEY `fk_affectation_vehicule` (`id_vehicule`),
  ADD KEY `fk_affectation_proposant` (`id_utilisateur_proposant`),
  ADD KEY `idx_affectation_expiration` (`statut`,`date_proposition`);

--
-- Index pour la table `alerte`
--
ALTER TABLE `alerte`
  ADD PRIMARY KEY (`id_alerte`),
  ADD KEY `idx_alerte_statut_priorite` (`statut`,`niveau_priorite`),
  ADD KEY `idx_alerte_livraison` (`id_livraison`),
  ADD KEY `fk_alerte_incident` (`id_incident`),
  ADD KEY `fk_alerte_responsable` (`id_responsable`);

--
-- Index pour la table `colis`
--
ALTER TABLE `colis`
  ADD PRIMARY KEY (`id_colis`),
  ADD KEY `idx_colis_demande` (`id_demande`),
  ADD KEY `fk_colis_depot` (`id_depot`),
  ADD KEY `fk_colis_depot_utilisateur` (`id_utilisateur_depot`);

--
-- Index pour la table `compte`
--
ALTER TABLE `compte`
  ADD PRIMARY KEY (`id_compte`),
  ADD UNIQUE KEY `uq_compte_email` (`email`),
  ADD UNIQUE KEY `uq_compte_nom_utilisateur` (`nom_utilisateur`);

--
-- Index pour la table `demande`
--
ALTER TABLE `demande`
  ADD PRIMARY KEY (`id_demande`),
  ADD UNIQUE KEY `uq_demande_numero_suivi` (`numero_suivi`),
  ADD KEY `idx_demande_expediteur_statut` (`id_expediteur`,`statut`),
  ADD KEY `fk_demande_zone` (`id_zone_recuperation`),
  ADD KEY `idx_demande_paiement` (`statut`,`date_verification`),
  ADD KEY `idx_demande_date` (`date_creation`);

--
-- Index pour la table `depot`
--
ALTER TABLE `depot`
  ADD PRIMARY KEY (`id_depot`);

--
-- Index pour la table `destinataire`
--
ALTER TABLE `destinataire`
  ADD PRIMARY KEY (`id_destinataire`),
  ADD KEY `idx_destinataire_demande` (`id_demande`);

--
-- Index pour la table `expediteur`
--
ALTER TABLE `expediteur`
  ADD PRIMARY KEY (`id_expediteur`),
  ADD UNIQUE KEY `uq_expediteur_compte` (`id_compte`);

--
-- Index pour la table `historique_statut_livraison`
--
ALTER TABLE `historique_statut_livraison`
  ADD PRIMARY KEY (`id_historique`),
  ADD KEY `idx_historique_livraison` (`id_livraison`,`date_changement`),
  ADD KEY `fk_historique_compte` (`id_compte`);

--
-- Index pour la table `incident`
--
ALTER TABLE `incident`
  ADD PRIMARY KEY (`id_incident`),
  ADD KEY `idx_incident_livraison` (`id_livraison`),
  ADD KEY `idx_incident_statut` (`statut`),
  ADD KEY `fk_incident_declarant` (`id_declarant`),
  ADD KEY `fk_incident_responsable` (`id_responsable`);

--
-- Index pour la table `journal_audit`
--
ALTER TABLE `journal_audit`
  ADD PRIMARY KEY (`id_journal`),
  ADD KEY `idx_audit_compte_date` (`id_compte`,`date_action`),
  ADD KEY `idx_audit_objet` (`type_objet`,`id_objet`),
  ADD KEY `idx_journal_date` (`date_action`);

--
-- Index pour la table `livraison`
--
ALTER TABLE `livraison`
  ADD PRIMARY KEY (`id_livraison`),
  ADD UNIQUE KEY `uq_livraison_demande` (`id_demande`),
  ADD KEY `idx_livraison_statut` (`statut`),
  ADD KEY `fk_livraison_destinataire` (`id_destinataire_recepteur`),
  ADD KEY `idx_livraison_reprog` (`statut`,`date_reprogrammation`),
  ADD KEY `idx_livraison_date` (`date_creation`);

--
-- Index pour la table `livreur`
--
ALTER TABLE `livreur`
  ADD PRIMARY KEY (`id_livreur`),
  ADD UNIQUE KEY `uq_livreur_compte` (`id_compte`),
  ADD UNIQUE KEY `uq_livreur_cin` (`cin`),
  ADD KEY `idx_livreur_vehicule` (`id_vehicule`),
  ADD KEY `idx_livreur_dispo` (`disponibilite`);

--
-- Index pour la table `livreur_permis`
--
ALTER TABLE `livreur_permis`
  ADD PRIMARY KEY (`id_livreur`,`categorie`);

--
-- Index pour la table `livreur_zone`
--
ALTER TABLE `livreur_zone`
  ADD PRIMARY KEY (`id_livreur`,`id_zone`),
  ADD KEY `fk_lz_zone` (`id_zone`);

--
-- Index pour la table `notification`
--
ALTER TABLE `notification`
  ADD PRIMARY KEY (`id_notification`),
  ADD KEY `idx_notification_compte_statut` (`id_compte`,`statut`),
  ADD KEY `fk_notification_livraison` (`id_livraison`),
  ADD KEY `idx_notification_purge` (`statut`,`date_lecture`);

--
-- Index pour la table `paiement`
--
ALTER TABLE `paiement`
  ADD PRIMARY KEY (`id_paiement`),
  ADD UNIQUE KEY `uq_paiement_reference` (`reference_paiement`),
  ADD UNIQUE KEY `uq_paiement_recu` (`numero_recu`),
  ADD UNIQUE KEY `uq_paiement_un_seul_valide` (`valide_unique`),
  ADD KEY `idx_paiement_demande` (`id_demande`),
  ADD KEY `idx_paiement_date` (`date_creation`);

--
-- Index pour la table `parametre`
--
ALTER TABLE `parametre`
  ADD PRIMARY KEY (`cle`);

--
-- Index pour la table `position_gps`
--
ALTER TABLE `position_gps`
  ADD PRIMARY KEY (`id_position`),
  ADD KEY `idx_position_livreur_date` (`id_livreur`,`date_enregistrement`),
  ADD KEY `idx_position_livraison_date` (`id_livraison`,`date_enregistrement`),
  ADD KEY `idx_position_date` (`date_enregistrement`);

--
-- Index pour la table `tarif`
--
ALTER TABLE `tarif`
  ADD PRIMARY KEY (`id_tarif`),
  ADD UNIQUE KEY `uq_tarif_un_seul_actif` (`actif_unique`),
  ADD KEY `fk_tarif_utilisateur` (`id_utilisateur`);

--
-- Index pour la table `utilisateur_interne`
--
ALTER TABLE `utilisateur_interne`
  ADD PRIMARY KEY (`id_utilisateur`),
  ADD UNIQUE KEY `uq_utilisateur_compte` (`id_compte`);

--
-- Index pour la table `vehicule`
--
ALTER TABLE `vehicule`
  ADD PRIMARY KEY (`id_vehicule`),
  ADD UNIQUE KEY `uq_vehicule_immat` (`immatriculation`),
  ADD KEY `fk_vehicule_zone` (`id_zone`);

--
-- Index pour la table `zone`
--
ALTER TABLE `zone`
  ADD PRIMARY KEY (`id_zone`),
  ADD UNIQUE KEY `uq_zone_nom_ville` (`nom_zone`,`ville`),
  ADD KEY `fk_zone_depot` (`id_depot`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `affectation`
--
ALTER TABLE `affectation`
  MODIFY `id_affectation` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT pour la table `alerte`
--
ALTER TABLE `alerte`
  MODIFY `id_alerte` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT pour la table `colis`
--
ALTER TABLE `colis`
  MODIFY `id_colis` int(10) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `compte`
--
ALTER TABLE `compte`
  MODIFY `id_compte` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT pour la table `demande`
--
ALTER TABLE `demande`
  MODIFY `id_demande` int(10) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `depot`
--
ALTER TABLE `depot`
  MODIFY `id_depot` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT pour la table `destinataire`
--
ALTER TABLE `destinataire`
  MODIFY `id_destinataire` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT pour la table `expediteur`
--
ALTER TABLE `expediteur`
  MODIFY `id_expediteur` int(10) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `historique_statut_livraison`
--
ALTER TABLE `historique_statut_livraison`
  MODIFY `id_historique` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT pour la table `incident`
--
ALTER TABLE `incident`
  MODIFY `id_incident` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT pour la table `journal_audit`
--
ALTER TABLE `journal_audit`
  MODIFY `id_journal` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=154;

--
-- AUTO_INCREMENT pour la table `livraison`
--
ALTER TABLE `livraison`
  MODIFY `id_livraison` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT pour la table `livreur`
--
ALTER TABLE `livreur`
  MODIFY `id_livreur` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT pour la table `notification`
--
ALTER TABLE `notification`
  MODIFY `id_notification` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=50;

--
-- AUTO_INCREMENT pour la table `paiement`
--
ALTER TABLE `paiement`
  MODIFY `id_paiement` int(10) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `position_gps`
--
ALTER TABLE `position_gps`
  MODIFY `id_position` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT pour la table `tarif`
--
ALTER TABLE `tarif`
  MODIFY `id_tarif` int(10) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `utilisateur_interne`
--
ALTER TABLE `utilisateur_interne`
  MODIFY `id_utilisateur` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT pour la table `vehicule`
--
ALTER TABLE `vehicule`
  MODIFY `id_vehicule` int(10) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `zone`
--
ALTER TABLE `zone`
  MODIFY `id_zone` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `affectation`
--
ALTER TABLE `affectation`
  ADD CONSTRAINT `fk_affectation_livraison` FOREIGN KEY (`id_livraison`) REFERENCES `livraison` (`id_livraison`),
  ADD CONSTRAINT `fk_affectation_livreur` FOREIGN KEY (`id_livreur`) REFERENCES `livreur` (`id_livreur`),
  ADD CONSTRAINT `fk_affectation_proposant` FOREIGN KEY (`id_utilisateur_proposant`) REFERENCES `utilisateur_interne` (`id_utilisateur`),
  ADD CONSTRAINT `fk_affectation_vehicule` FOREIGN KEY (`id_vehicule`) REFERENCES `vehicule` (`id_vehicule`);

--
-- Contraintes pour la table `alerte`
--
ALTER TABLE `alerte`
  ADD CONSTRAINT `fk_alerte_incident` FOREIGN KEY (`id_incident`) REFERENCES `incident` (`id_incident`),
  ADD CONSTRAINT `fk_alerte_livraison` FOREIGN KEY (`id_livraison`) REFERENCES `livraison` (`id_livraison`),
  ADD CONSTRAINT `fk_alerte_responsable` FOREIGN KEY (`id_responsable`) REFERENCES `utilisateur_interne` (`id_utilisateur`);

--
-- Contraintes pour la table `colis`
--
ALTER TABLE `colis`
  ADD CONSTRAINT `fk_colis_demande` FOREIGN KEY (`id_demande`) REFERENCES `demande` (`id_demande`),
  ADD CONSTRAINT `fk_colis_depot` FOREIGN KEY (`id_depot`) REFERENCES `depot` (`id_depot`),
  ADD CONSTRAINT `fk_colis_depot_utilisateur` FOREIGN KEY (`id_utilisateur_depot`) REFERENCES `utilisateur_interne` (`id_utilisateur`);

--
-- Contraintes pour la table `demande`
--
ALTER TABLE `demande`
  ADD CONSTRAINT `fk_demande_expediteur` FOREIGN KEY (`id_expediteur`) REFERENCES `expediteur` (`id_expediteur`),
  ADD CONSTRAINT `fk_demande_zone` FOREIGN KEY (`id_zone_recuperation`) REFERENCES `zone` (`id_zone`);

--
-- Contraintes pour la table `destinataire`
--
ALTER TABLE `destinataire`
  ADD CONSTRAINT `fk_destinataire_demande` FOREIGN KEY (`id_demande`) REFERENCES `demande` (`id_demande`);

--
-- Contraintes pour la table `expediteur`
--
ALTER TABLE `expediteur`
  ADD CONSTRAINT `fk_expediteur_compte` FOREIGN KEY (`id_compte`) REFERENCES `compte` (`id_compte`);

--
-- Contraintes pour la table `historique_statut_livraison`
--
ALTER TABLE `historique_statut_livraison`
  ADD CONSTRAINT `fk_historique_compte` FOREIGN KEY (`id_compte`) REFERENCES `compte` (`id_compte`),
  ADD CONSTRAINT `fk_historique_livraison` FOREIGN KEY (`id_livraison`) REFERENCES `livraison` (`id_livraison`);

--
-- Contraintes pour la table `incident`
--
ALTER TABLE `incident`
  ADD CONSTRAINT `fk_incident_declarant` FOREIGN KEY (`id_declarant`) REFERENCES `compte` (`id_compte`),
  ADD CONSTRAINT `fk_incident_livraison` FOREIGN KEY (`id_livraison`) REFERENCES `livraison` (`id_livraison`),
  ADD CONSTRAINT `fk_incident_responsable` FOREIGN KEY (`id_responsable`) REFERENCES `utilisateur_interne` (`id_utilisateur`);

--
-- Contraintes pour la table `journal_audit`
--
ALTER TABLE `journal_audit`
  ADD CONSTRAINT `fk_audit_compte` FOREIGN KEY (`id_compte`) REFERENCES `compte` (`id_compte`);

--
-- Contraintes pour la table `livraison`
--
ALTER TABLE `livraison`
  ADD CONSTRAINT `fk_livraison_demande` FOREIGN KEY (`id_demande`) REFERENCES `demande` (`id_demande`),
  ADD CONSTRAINT `fk_livraison_destinataire` FOREIGN KEY (`id_destinataire_recepteur`) REFERENCES `destinataire` (`id_destinataire`);

--
-- Contraintes pour la table `livreur`
--
ALTER TABLE `livreur`
  ADD CONSTRAINT `fk_livreur_compte` FOREIGN KEY (`id_compte`) REFERENCES `compte` (`id_compte`),
  ADD CONSTRAINT `fk_livreur_vehicule` FOREIGN KEY (`id_vehicule`) REFERENCES `vehicule` (`id_vehicule`);

--
-- Contraintes pour la table `livreur_permis`
--
ALTER TABLE `livreur_permis`
  ADD CONSTRAINT `fk_permis_livreur` FOREIGN KEY (`id_livreur`) REFERENCES `livreur` (`id_livreur`);

--
-- Contraintes pour la table `livreur_zone`
--
ALTER TABLE `livreur_zone`
  ADD CONSTRAINT `fk_lz_livreur` FOREIGN KEY (`id_livreur`) REFERENCES `livreur` (`id_livreur`),
  ADD CONSTRAINT `fk_lz_zone` FOREIGN KEY (`id_zone`) REFERENCES `zone` (`id_zone`);

--
-- Contraintes pour la table `notification`
--
ALTER TABLE `notification`
  ADD CONSTRAINT `fk_notification_compte` FOREIGN KEY (`id_compte`) REFERENCES `compte` (`id_compte`),
  ADD CONSTRAINT `fk_notification_livraison` FOREIGN KEY (`id_livraison`) REFERENCES `livraison` (`id_livraison`);

--
-- Contraintes pour la table `paiement`
--
ALTER TABLE `paiement`
  ADD CONSTRAINT `fk_paiement_demande` FOREIGN KEY (`id_demande`) REFERENCES `demande` (`id_demande`);

--
-- Contraintes pour la table `position_gps`
--
ALTER TABLE `position_gps`
  ADD CONSTRAINT `fk_position_livraison` FOREIGN KEY (`id_livraison`) REFERENCES `livraison` (`id_livraison`),
  ADD CONSTRAINT `fk_position_livreur` FOREIGN KEY (`id_livreur`) REFERENCES `livreur` (`id_livreur`);

--
-- Contraintes pour la table `tarif`
--
ALTER TABLE `tarif`
  ADD CONSTRAINT `fk_tarif_utilisateur` FOREIGN KEY (`id_utilisateur`) REFERENCES `utilisateur_interne` (`id_utilisateur`);

--
-- Contraintes pour la table `utilisateur_interne`
--
ALTER TABLE `utilisateur_interne`
  ADD CONSTRAINT `fk_utilisateur_compte` FOREIGN KEY (`id_compte`) REFERENCES `compte` (`id_compte`);

--
-- Contraintes pour la table `vehicule`
--
ALTER TABLE `vehicule`
  ADD CONSTRAINT `fk_vehicule_zone` FOREIGN KEY (`id_zone`) REFERENCES `zone` (`id_zone`);

--
-- Contraintes pour la table `zone`
--
ALTER TABLE `zone`
  ADD CONSTRAINT `fk_zone_depot` FOREIGN KEY (`id_depot`) REFERENCES `depot` (`id_depot`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

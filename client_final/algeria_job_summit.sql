-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : mar. 03 mars 2026 à 13:28
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `algeria_job_summit`
--

-- --------------------------------------------------------

--
-- Structure de la table `events`
--

CREATE TABLE `events` (
  `id` int(11) NOT NULL,
  `image` varchar(255) NOT NULL,
  `type` varchar(50) DEFAULT NULL,
  `title_fr` text DEFAULT NULL,
  `title_en` text DEFAULT NULL,
  `title_ar` text DEFAULT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `time` varchar(50) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `description_fr` text DEFAULT NULL,
  `description_en` text DEFAULT NULL,
  `description_ar` text DEFAULT NULL,
  `speaker_fr` varchar(255) DEFAULT NULL,
  `speaker_en` varchar(255) DEFAULT NULL,
  `speaker_ar` varchar(255) DEFAULT NULL,
  `role_fr` varchar(255) DEFAULT NULL,
  `role_en` varchar(255) DEFAULT NULL,
  `role_ar` varchar(255) DEFAULT NULL,
  `initials` varchar(10) DEFAULT NULL,
  `gradient` varchar(255) DEFAULT NULL,
  `spots` varchar(100) DEFAULT NULL,
  `duration` varchar(50) DEFAULT NULL,
  `all_day` tinyint(1) DEFAULT 0,
  `archive` int(2) NOT NULL DEFAULT 0,
  `key_words` text NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `events`
--

INSERT INTO `events` (`id`, `image`, `type`, `title_fr`, `title_en`, `title_ar`, `start_date`, `end_date`, `time`, `location`, `description_fr`, `description_en`, `description_ar`, `speaker_fr`, `speaker_en`, `speaker_ar`, `role_fr`, `role_en`, `role_ar`, `initials`, `gradient`, `spots`, `duration`, `all_day`, `archive`, `key_words`, `created_at`) VALUES
(1, '', 'panel', 'dfsdf', 'sdfsdfs', 'dfsdfsdf', '2026-02-27', '2026-02-26', 'sdfsd', 'fsdf', 'sdfsd', 'fsdfsd', 'fsdfs', 'sfsdf', 'sdf', 'sdfsdf', 'sdfsdf', 'sdf', 'sdfsdf', '', '', '', '', 0, 0, 'test,testkk,dfgdfg,ffffff', '2026-03-01 13:46:10'),
(2, '', 'conference', 'IA et Recrutement Prédictif en Algérie', NULL, NULL, '2026-05-12', '2026-05-12', '10:30 – 11:30', 'Salle Innovation B', 'Discours inaugural sur la transformation numérique du marché de l\'emploi algérien. Le Ministre présente les axes stratégiques 2030 pour la création d\'emplois durables et la montée en compétences de la jeunesse.', NULL, NULL, 'Sarah Rahmani', NULL, NULL, 'DRH, Sonatrach Digital', NULL, NULL, 'SR', 'linear-gradient(135deg,#667eea,#764ba2)', '8 places restantes', '1h', 0, 1, '', '2026-03-01 13:46:10'),
(3, '', 'workshop', 'CV Booster : Optimisez votre Profil LinkedIn', NULL, NULL, '2026-05-12', '2026-05-12', '11:30 – 13:00', 'Atelier C — 30 places', 'Discours inaugural sur la transformation numérique du marché de l\'emploi algérien. Le Ministre présente les axes stratégiques 2030 pour la création d\'emplois durables et la montée en compétences de la jeunesse.', NULL, NULL, 'Mounir Bouzidi', NULL, NULL, 'Career Coach Certifié', NULL, NULL, 'MB', 'linear-gradient(135deg,#f093fb,#f5576c)', '5 places restantes', '1h30', 0, 0, '', '2026-03-01 13:46:10'),
(4, '', 'panel', 'Start-up ou Grande Entreprise : Emploi Jeune', NULL, NULL, '2026-05-12', '2026-05-12', '14:30 – 15:30', 'Salle Plénier A', 'Discours inaugural sur la transformation numérique du marché de l\'emploi algérien. Le Ministre présente les axes stratégiques 2030 pour la création d\'emplois durables et la montée en compétences de la jeunesse.', NULL, NULL, 'Nadia Sahraoui + 3 intervenants', NULL, NULL, 'Experts & Leaders', NULL, NULL, 'NS', 'linear-gradient(135deg,#fa709a,#fee140)', 'Accès libre', '1h', 0, 0, '', '2026-03-01 13:46:10'),
(5, '', 'networking', 'Welcome Cocktail & Premier Networking', NULL, NULL, '2026-05-12', '2026-05-12', '18:00 – 20:00', 'Espace Lounge — RDC', 'Soirée d\'accueil avec rencontres professionnelles, échanges de cartes de visite et présentation des exposants. Open bar inclus.', NULL, NULL, 'Équipe AJS 2026', NULL, NULL, 'Organisateurs', NULL, NULL, 'AJ', 'linear-gradient(135deg,#4facfe,#00f2fe)', 'Accès libre', '2h', 0, 0, '', '2026-03-01 13:46:10'),
(6, '', 'conference', 'Green Jobs : Opportunités de la Transition Énergétique', NULL, NULL, '2026-05-13', '2026-05-13', '09:00 – 10:00', 'Salle Énergie C', 'Exploration des métiers verts émergents dans le contexte de la stratégie nationale algérienne de transition énergétique à horizon 2035.', NULL, NULL, 'Youcef Khelil', NULL, NULL, 'Expert Énergie Renouvelable', NULL, NULL, 'YK', 'linear-gradient(135deg,#43e97b,#38f9d7)', 'Accès libre', '1h', 0, 0, '', '2026-03-01 13:46:10'),
(7, '', 'workshop', 'Bootcamp Freelance : Lancez-vous en 90 Jours', NULL, NULL, '2026-05-13', '2026-05-13', '10:30 – 12:30', 'Atelier D', 'Cadre légal du freelancing en Algérie, acquisition des premiers clients, outils de facturation. Atelier intensif avec cas pratiques.', NULL, NULL, 'Ilhem Larbi', NULL, NULL, 'Freelance Designer, 10k+ clients', NULL, NULL, 'IL', 'linear-gradient(135deg,#f093fb,#f5576c)', '12 places', '2h', 0, 0, '', '2026-03-01 13:46:10'),
(8, '', 'panel', 'La Femme dans la Tech Algérienne', NULL, NULL, '2026-05-13', '2026-05-13', '14:00 – 15:30', 'Salle Plénier A', 'Panel avec des pionnières du secteur technologique algérien sur les défis et les solutions pour plus d\'inclusion dans les métiers du numérique.', NULL, NULL, 'Nadia Sahraoui', NULL, NULL, 'CTO, Jumia Algérie', NULL, NULL, 'NS', 'linear-gradient(135deg,#fa709a,#fee140)', 'Accès libre', '1h30', 0, 0, '', '2026-03-01 13:46:10'),
(9, '', 'networking', 'Speed Networking — 20 Rencontres Garanties', NULL, NULL, '2026-05-13', '2026-05-13', '17:00 – 18:30', 'Espace B', 'Format speed-dating professionnel : 5 minutes par rencontre, 20 rencontres garanties. Échangez avec recruteurs, RH et professionnels de votre secteur.', NULL, NULL, 'Équipe AJS 2026', NULL, NULL, 'Facilitateurs', NULL, NULL, 'AJ', 'linear-gradient(135deg,#4facfe,#00f2fe)', 'Inscription requise', '1h30', 0, 0, '', '2026-03-01 13:46:10'),
(10, '', 'conference', 'Financement & Appui à l\'Entrepreneuriat Jeune', NULL, NULL, '2026-05-14', '2026-05-14', '09:30 – 11:00', 'Salle Finance D', 'Présentation des dispositifs ANSEJ, CNAC et partenaires bancaires pour le financement des projets portés par les jeunes entrepreneurs algériens.', NULL, NULL, 'Omar Djerbi', NULL, NULL, 'Dir. ANSEJ Algérie', NULL, NULL, 'OD', 'linear-gradient(135deg,#667eea,#764ba2)', 'Accès libre', '1h30', 0, 0, '', '2026-03-01 13:46:10'),
(14, '', 'networking', 'sdf', 'sdfsdf', 'sdff', '2026-03-17', '2026-03-10', 'sfsd', 'sdfsdf', 'ffffffffe', 'zerzerzr', 'zerzer', 'effffffffff', 'fsssssssss', 'fgggggggggsd', 'fsdff', 'sdfsdf', 'sdfsdf', 'E', 'linear-gradient(135deg,#42275a,#734b6d)', '', 'fsdf', 0, 0, 'sdf,dsfsdf,fsdfsdf', '2026-03-02 11:10:24');

-- --------------------------------------------------------

--
-- Structure de la table `exposants`
--

CREATE TABLE `exposants` (
  `id` int(11) NOT NULL,
  `exposant_code` varchar(100) NOT NULL,
  `denomination` varchar(255) NOT NULL,
  `adress_exposant` text NOT NULL,
  `nom` varchar(100) NOT NULL,
  `prenom` varchar(100) NOT NULL,
  `fonction` varchar(150) NOT NULL,
  `wilaya` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `telephone` varchar(30) NOT NULL,
  `entreprise_nom` varchar(200) NOT NULL,
  `logo` varchar(255) DEFAULT NULL,
  `secteur_activite` varchar(150) NOT NULL,
  `taille_entreprise` varchar(100) DEFAULT NULL,
  `pack` int(11) NOT NULL,
  `message` text DEFAULT NULL,
  `status` enum('pending','confirmed','rejected') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `exposants`
--

INSERT INTO `exposants` (`id`, `exposant_code`, `denomination`, `adress_exposant`, `nom`, `prenom`, `fonction`, `wilaya`, `email`, `telephone`, `entreprise_nom`, `logo`, `secteur_activite`, `taille_entreprise`, `pack`, `message`, `status`, `created_at`) VALUES
(3, 'AJS-EXP-381FB886', '', '', 'test', 'test', 'test', '03', 'test@ghmd.df', '0795573214', 'BADR', 'logo_699ee03bec78e.png', 'BTP & Immobilier', '11 – 50 employés (Petite)', 2, 'test', 'confirmed', '2026-02-25 11:42:51'),
(4, 'AJS-EXP-0E36146A', '', '', 'test', 'test', 'test', '04', 'tesht@ghmd.dff', '0796739512', 'test', 'logo_699ee09019a1b.png', 'Tourisme & Hôtellerie', '1 – 10 employés (Micro)', 3, '', 'confirmed', '2026-02-25 11:44:16'),
(5, 'AJS-EXP-69550189', '', '', 'test', 'test', 'test', '16', 'test@ghmrd.df', '0658947777', 'test', 'logo_699ee0b936b6c.png', 'Télécommunications', '11 – 50 employés (Petite)', 5, 'efrsefs', 'pending', '2026-02-25 11:44:57'),
(6, 'AJS-EXP-EE38EAE6', '', '', 'sdfsf', 'sdfsdf', 'sdfsf', '16', 'test@ghmfd.dff', '0541993333', 'df', 'logo_699ee0dfee4c0.png', 'Commerce & Distribution', '11 – 50 employés (Petite)', 5, 'df', 'pending', '2026-02-25 11:45:35'),
(7, 'AJS-EXP-A6551EDB', 'tetst', 'tetttt', 'ghjhj', 'jjjjjjj', 'jjjjjjjj', '17', 'test@cchmd.df', '14141414141', 'undefined', 'logo_69a6c72788a3a.png', 'Tourisme & Hôtellerie', NULL, 12, 'test', 'pending', '2026-03-03 11:33:59'),
(8, 'AJS-EXP-C309DE10', 'ffffff', 'ffffff', 'test', 'hhhhh', 'hhhhhhh', '18', 'omri.wissem.29@gmail.com', '4111111', 'undefined', 'logo_69a6c986695e0.png', 'Startup & Innovation', NULL, 11, 'hhhhhh', 'pending', '2026-03-03 11:44:06'),
(9, 'AJS-EXP-B63E09C6', 'test', 'test', 'tet', 'est', 'sdfsf', '17', 'wissemomri2024@gmail.com', '444444444444', 'undefined', 'logo_69a6ca981b090.png', 'Télécommunications', NULL, 15, '', 'pending', '2026-03-03 11:48:40');

-- --------------------------------------------------------

--
-- Structure de la table `faq`
--

CREATE TABLE `faq` (
  `id` int(11) NOT NULL,
  `question_fr` varchar(255) NOT NULL,
  `question_en` varchar(255) NOT NULL,
  `question_ar` varchar(255) NOT NULL,
  `answer_fr` text NOT NULL,
  `answer_en` text DEFAULT NULL,
  `answer_ar` text DEFAULT NULL,
  `position` int(11) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `faq`
--

INSERT INTO `faq` (`id`, `question_fr`, `question_en`, `question_ar`, `answer_fr`, `answer_en`, `answer_ar`, `position`, `status`, `created_at`) VALUES
(1, 'Comment obtenir un badge visiteur ?', ' Inscrivez-vous en ligne via le formulaire. Vous recevrez votre\n          badge par email.', '', ' Inscrivez-vous en ligne via le formulaire. Vous recevrez votre', '', NULL, 0, 'active', '2026-02-25 13:02:40'),
(3, 'Comment réserver un stand ?', ' Les entreprises peuvent réserver via l’espace exposant ou\n          contacter l’équipe organisation.', '', '', '', '', 0, 'active', '2026-02-25 13:19:28'),
(4, 'Où se déroule l’événement ?', 'Palais des Expositions – Sétif. Accès parking et transport public          disponible.', 'tt', 'tt', 'ttt', 'ttt', 0, 'inactive', '2026-02-26 08:07:31'),
(5, 'L\'entrée est-elle gratuite ?', '   Oui pour les visiteurs inscrits. Les stands exposants sont\r\n          payants.', '', '', '', '', 0, 'active', '2026-02-25 13:19:28');

-- --------------------------------------------------------

--
-- Structure de la table `hero_countdown`
--

CREATE TABLE `hero_countdown` (
  `id` int(11) NOT NULL,
  `event_title_fr` text DEFAULT NULL,
  `event_title_en` text DEFAULT NULL,
  `event_title_ar` text DEFAULT NULL,
  `event_dates` varchar(255) DEFAULT NULL,
  `event_location_fr` varchar(255) DEFAULT NULL,
  `event_location_ar` varchar(255) DEFAULT NULL,
  `hero_button_primary` varchar(255) DEFAULT NULL,
  `hero_button_secondary` varchar(255) DEFAULT NULL,
  `countdown_date` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `packs`
--

CREATE TABLE `packs` (
  `id` int(11) NOT NULL,
  `name_fr` varchar(100) NOT NULL,
  `name_en` varchar(100) DEFAULT NULL,
  `name_ar` varchar(100) DEFAULT NULL,
  `surface_fr` varchar(50) DEFAULT NULL,
  `surface_en` varchar(50) DEFAULT NULL,
  `surface_ar` varchar(50) DEFAULT NULL,
  `price` decimal(12,2) NOT NULL,
  `price_label_fr` varchar(100) DEFAULT NULL,
  `price_label_en` varchar(100) DEFAULT NULL,
  `price_label_ar` varchar(100) DEFAULT NULL,
  `icon` varchar(50) DEFAULT 'fa-box',
  `description_fr` text DEFAULT NULL,
  `description_en` text DEFAULT NULL,
  `description_ar` text DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `sort_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `packs`
--

INSERT INTO `packs` (`id`, `name_fr`, `name_en`, `name_ar`, `surface_fr`, `surface_en`, `surface_ar`, `price`, `price_label_fr`, `price_label_en`, `price_label_ar`, `icon`, `description_fr`, `description_en`, `description_ar`, `is_active`, `sort_order`, `created_at`) VALUES
(10, 'Stand 9m²', 'Stand 9m²', 'Stand 9m²', '9m²', '9m²', '9m²', 153000.00, 'DZD HT', 'DZD HT', 'DZD HT', '📦', 'Mobiler : 01 table', 'Mobiler : 01 table', 'Mobiler : 01 table', 1, 0, '2026-03-03 10:13:23'),
(11, 'Stand 12m²', 'Stand 12m²', 'Stand 12m²', '12m²', '12m²', '12m²', 204000.00, 'DZD HT', 'DZD HT', 'DZD HT', '🧩', 'Mobiler : 01 table, 03 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise éléctrique', 'Mobiler : 01 table, 03 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise éléctrique', 'Mobiler : 01 table, 03 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise éléctrique', 1, 0, '2026-03-03 10:43:50'),
(12, 'Stand 15m²', 'Stand 15m²', 'Stand 15m²', '15m²', '15m²', '15m²', 250000.00, 'DZD HT', 'DZD HT', 'DZD HT', '🏢', 'Mobiler : 01 table, 03 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise éléctrique', 'Mobiler : 01 table, 03 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise éléctrique', 'Mobiler : 01 table, 03 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise éléctrique', 1, 0, '2026-03-03 10:46:45'),
(13, 'Stand 18m²', 'Stand 18m²', 'Stand 18m²', '18m²', '18m²', '18m²', 306000.00, 'DZD HT', 'DZD HT', 'DZD HT', '🚀', 'Mobiler : 02 table, 06 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise électrique et un desk de réception', 'Mobiler : 02 table, 06 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise électrique et un desk de réception', 'Mobiler : 02 table, 06 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise électrique et un desk de réception', 1, 0, '2026-03-03 10:51:33'),
(14, 'Stand Nu', 'Stand Nu', 'Stand Nu', '-', '-', '-', 15000.00, 'DZD HT', 'DZD HT', 'DZD HT', '⭐', 'Espace livré brut, sans cloison, mobilier ni revêtement ds sol', 'Espace livré brut, sans cloison, mobilier ni revêtement ds sol', 'Espace livré brut, sans cloison, mobilier ni revêtement ds sol', 1, 0, '2026-03-03 11:01:04'),
(15, 'Zone start-up', 'Zone start-up', 'Zone start-up', '-', '-', '-', 50000.00, 'DZD HT', 'DZD HT', 'DZD HT', '💼', 'Espace dedie aux jeunes innovateurs et porteurs de projets à fort potentiel', 'Espace dedie aux jeunes innovateurs et porteurs de projets à fort potentiel', 'Espace dedie aux jeunes innovateurs et porteurs de projets à fort potentiel', 1, 0, '2026-03-03 11:11:40');

-- --------------------------------------------------------

--
-- Structure de la table `pack_features`
--

CREATE TABLE `pack_features` (
  `id` int(11) NOT NULL,
  `pack_id` int(11) NOT NULL,
  `feature` text NOT NULL,
  `feature_en` text DEFAULT NULL,
  `feature_ar` text DEFAULT NULL,
  `sort_order` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `pack_features`
--

INSERT INTO `pack_features` (`id`, `pack_id`, `feature`, `feature_en`, `feature_ar`, `sort_order`) VALUES
(28, 10, 'Mobiler : 01 table, 03 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise éléctrique', 'Mobiler : 01 table, 03 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise éléctrique', 'Mobiler : 01 table, 03 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise éléctrique', 1),
(29, 10, 'Visibilité sur le site de l\'évènement', 'Visibilité sur le site de l\'évènement', 'Visibilité sur le site de l\'évènement', 2),
(30, 10, 'Annonce de votre participation sur nos réseaux sociaux', 'Annonce de votre participation sur nos réseaux sociaux', 'Annonce de votre participation sur nos réseaux sociaux', 3),
(31, 10, 'Mailing', 'Mailing', 'Mailing', 4),
(32, 11, 'Mobiler : 01 table, 03 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise éléctrique', 'Mobiler : 01 table, 03 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise éléctrique', 'Mobiler : 01 table, 03 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise éléctrique', 1),
(33, 11, 'Visibilité sur le site de l\'évènement', 'Visibilité sur le site de l\'évènement', 'Visibilité sur le site de l\'évènement', 2),
(34, 11, 'Annonce de votre participation sur nos réseaux sociaux', 'Annonce de votre participation sur nos réseaux sociaux', 'Annonce de votre participation sur nos réseaux sociaux', 3),
(35, 11, 'Mailing', 'Mailing', 'Mailing', 4),
(36, 12, 'Mobiler : 01 table, 03 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise éléctrique', 'Mobiler : 01 table, 03 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise éléctrique', 'Mobiler : 01 table, 03 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise éléctrique', 1),
(37, 12, 'Visibilité sur le site de l\'évènement', 'Visibilité sur le site de l\'évènement', 'Visibilité sur le site de l\'évènement', 2),
(38, 12, 'Annonce de votre participation sur nos réseaux sociaux', 'Annonce de votre participation sur nos réseaux sociaux', 'Annonce de votre participation sur nos réseaux sociaux', 3),
(39, 12, 'Mailing', 'Mailing', 'Mailing', 4),
(40, 13, 'Mobiler : 02 table, 06 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise électrique et un desk de réception', 'Mobiler : 02 table, 06 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise électrique et un desk de réception', 'Mobiler : 02 table, 06 chaises, une signalétique frontale, une moquette au sol, une corbeille et une prise électrique et un desk de réception', 1),
(41, 13, 'Visibilité sur le site de l\'évènement et nos réseaux sociaux', 'Visibilité sur le site de l\'évènement et nos réseaux sociaux', 'Visibilité sur le site de l\'évènement et nos réseaux sociaux', 2),
(42, 13, 'Invitation ciblé selon les profils recherchés', 'Invitation ciblé selon les profils recherchés', 'Invitation ciblé selon les profils recherchés', 3),
(43, 13, 'Mailing', 'Mailing', 'Mailing', 4),
(44, 14, 'Espace livré brut, sans cloison, mobilier ni revêtement ds sol', 'Espace livré brut, sans cloison, mobilier ni revêtement ds sol', 'Espace livré brut, sans cloison, mobilier ni revêtement ds sol', 1),
(45, 14, 'Surface minimal requise: 18m²', 'Surface minimal requise: 18m²', 'Surface minimal requise: 18m²', 2),
(46, 14, 'Alimentation électrique 220 incluse.', 'Alimentation électrique 220 incluse.', 'Alimentation électrique 220 incluse.', 3),
(47, 14, 'Des cloisons de séparation sont prévues en cas de stands adjacents.', 'Des cloisons de séparation sont prévues en cas de stands adjacents.', 'Des cloisons de séparation sont prévues en cas de stands adjacents.', 4),
(48, 14, 'L\'aménagement est à la charge de l\'exposant, qui assure la personnalisation complète de son espace', 'L\'aménagement est à la charge de l\'exposant, qui assure la personnalisation complète de son espace', 'L\'aménagement est à la charge de l\'exposant, qui assure la personnalisation complète de son espace', 5),
(49, 15, 'Espace dedie aux jeunes innovateurs et porteurs de projets à fort potentiel', 'Espace dedie aux jeunes innovateurs et porteurs de projets à fort potentiel', 'Espace dedie aux jeunes innovateurs et porteurs de projets à fort potentiel', 1),
(50, 15, 'Un cadre propice à la visibilité, aux connexion stratégiques et à l\'émergence de solution nouvelles', 'Un cadre propice à la visibilité, aux connexion stratégiques et à l\'émergence de solution nouvelles', 'Un cadre propice à la visibilité, aux connexion stratégiques et à l\'émergence de solution nouvelles', 2);

-- --------------------------------------------------------

--
-- Structure de la table `schedule`
--

CREATE TABLE `schedule` (
  `id` int(11) NOT NULL,
  `day_id` int(11) NOT NULL,
  `time` time NOT NULL,
  `type` varchar(50) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `speaker_name` varchar(100) DEFAULT NULL,
  `speaker_avatar` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `title_fr` varchar(255) NOT NULL,
  `title_en` varchar(255) NOT NULL,
  `title_ar` varchar(255) NOT NULL,
  `description_fr` text DEFAULT NULL,
  `description_en` text DEFAULT NULL,
  `description_ar` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `schedule`
--

INSERT INTO `schedule` (`id`, `day_id`, `time`, `type`, `location`, `speaker_name`, `speaker_avatar`, `created_at`, `title_fr`, `title_en`, `title_ar`, `description_fr`, `description_en`, `description_ar`) VALUES
(9, 4, '09:00:00', 'keynote', 'Salle A', 'Alice Dupont', NULL, '2026-03-01 10:11:03', 'Ouverture du programme', 'Opening Session', 'افتتاح البرنامج', 'Bienvenue à tous les participants.', 'Welcome all participants.', 'مرحبا بجميع المشاركين.'),
(10, 4, '10:00:00', 'panel', 'Salle B', 'Bob Martin', NULL, '2026-03-01 10:11:03', 'Panel sur l\'innovation', 'Innovation Panel', 'حلقة نقاش حول الابتكار', 'Discussion sur les nouvelles tendances technologiques.', 'Discussion on new tech trends.', 'مناقشة حول أحدث الاتجاهات التكنولوجية.'),
(11, 4, '11:00:00', 'workshop', 'Salle C', 'Carla Ahmed', NULL, '2026-03-01 10:11:03', 'Atelier pratique', 'Practical Workshop', 'ورشة عملية', 'Apprenez à créer votre propre projet.', 'Learn to create your own project.', 'تعلم كيفية إنشاء مشروعك الخاص.'),
(12, 4, '12:00:00', 'break', 'Cafétéria', NULL, NULL, '2026-03-01 10:11:03', 'Pause café', 'Coffee Break', 'استراحة قهوة', 'Profitez de la pause pour vous détendre.', 'Enjoy a short break.', 'استمتع باستراحة قصيرة.'),
(13, 4, '12:30:00', 'keynote', 'Salle A', 'David Lopez', NULL, '2026-03-01 10:11:03', 'Conférence spéciale', 'Special Talk', 'حديث خاص', 'Une présentation inspirante pour les participants.', 'An inspiring talk for participants.', 'عرض ملهم للمشاركين.'),
(14, 4, '14:00:00', 'workshop', 'Salle B', 'Emma Nguyen', NULL, '2026-03-01 10:11:03', 'Atelier interactif', 'Interactive Workshop', 'ورشة تفاعلية', 'Travaillez en groupe pour résoudre des problèmes.', 'Work in groups to solve problems.', 'اعمل في مجموعات لحل المشاكل.'),
(15, 5, '09:00:00', 'keynote', 'Salle A', 'Fatima Zahra', NULL, '2026-03-01 10:11:03', 'Ouverture du deuxième jour', 'Second Day Opening', 'افتتاح اليوم الثاني', 'Introduction aux sessions du jour.', 'Introduction to today sessions.', 'مقدمة لجلسات اليوم.'),
(16, 5, '10:00:00', 'panel', 'Salle C', 'George Smith', NULL, '2026-03-01 10:11:03', 'Table ronde sur la tech', 'Tech Roundtable', 'حلقة نقاش حول التقنية', 'Experts discutent des technologies émergentes.', 'Experts discuss emerging tech.', 'يناقش الخبراء التقنيات الناشئة.'),
(17, 5, '11:00:00', 'workshop', 'Salle B', 'Hana Ali', NULL, '2026-03-01 10:11:03', 'Atelier AI', 'AI Workshop', 'ورشة الذكاء الاصطناعي', 'Apprenez à créer des modèles AI.', 'Learn to build AI models.', 'تعلم كيفية بناء نماذج الذكاء الاصطناعي.'),
(18, 5, '12:00:00', 'break', 'Cafétéria', NULL, NULL, '2026-03-01 10:11:03', 'Pause déjeuner', 'Lunch Break', 'استراحة الغداء', 'Prenez un moment pour déjeuner.', 'Take a lunch break.', 'خذ استراحة لتناول الغداء.'),
(19, 5, '13:00:00', 'panel', 'Salle A', 'Ibrahim Khan', NULL, '2026-03-01 10:11:03', 'Discussion sur l\'entrepreneuriat', 'Entrepreneurship Discussion', 'مناقشة حول ريادة الأعمال', 'Partage d’expériences d’entrepreneurs.', 'Sharing experiences of entrepreneurs.', 'مشاركة تجارب رواد الأعمال.'),
(20, 5, '14:30:00', 'workshop', 'Salle C', 'Julia Perez', NULL, '2026-03-01 10:11:03', 'Atelier Marketing', 'Marketing Workshop', 'ورشة التسويق', 'Apprendre les bases du marketing digital.', 'Learn digital marketing basics.', 'تعلم أساسيات التسويق الرقمي.'),
(21, 6, '09:00:00', 'keynote', 'Salle A', 'Khalid Ben', NULL, '2026-03-01 10:11:03', 'Ouverture du troisième jour', 'Third Day Opening', 'افتتاح اليوم الثالث', 'Introduction et agenda de la journée.', 'Introduction and agenda for the day.', 'مقدمة وجدول أعمال اليوم.'),
(22, 6, '10:00:00', 'workshop', 'Salle B', 'Laura Silva', NULL, '2026-03-01 10:11:03', 'Atelier Design', 'Design Workshop', 'ورشة التصميم', 'Création de prototypes rapides.', 'Creating quick prototypes.', 'إنشاء نماذج أولية سريعة.'),
(23, 6, '11:00:00', 'panel', 'Salle C', 'Mohamed Salah', NULL, '2026-03-01 10:11:03', 'Panel sur l’innovation', 'Innovation Panel', 'حلقة نقاش حول الابتكار', 'Discussion sur les dernières tendances.', 'Discussion on latest trends.', 'مناقشة حول أحدث الاتجاهات.'),
(24, 6, '12:00:00', 'break', 'Cafétéria', NULL, NULL, '2026-03-01 10:11:03', 'Pause', 'Break', 'استراحة', 'Prenez une pause bien méritée.', 'Take a well-deserved break.', 'خذ استراحة مستحقة.'),
(25, 6, '12:30:00', 'keynote', 'Salle A', 'Nora Haddad', NULL, '2026-03-01 10:11:03', 'Présentation finale', 'Final Talk', 'العرض النهائي', 'Résumé et clôture de l’événement.', 'Summary and closing of the event.', 'ملخص وختام الحدث.'),
(26, 6, '14:00:00', 'workshop', 'Salle B', 'Omar Youssef', NULL, '2026-03-01 10:11:03', 'Atelier pratique avancé', 'Advanced Workshop', 'ورشة عملية متقدمة', 'Approfondir les compétences acquises.', 'Deepen acquired skills.', 'تعميق المهارات المكتسبة.');

-- --------------------------------------------------------

--
-- Structure de la table `schedule_days`
--

CREATE TABLE `schedule_days` (
  `id` int(11) NOT NULL,
  `date` date NOT NULL,
  `name_fr` varchar(100) NOT NULL,
  `name_en` varchar(100) NOT NULL,
  `name_ar` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `schedule_days`
--

INSERT INTO `schedule_days` (`id`, `date`, `name_fr`, `name_en`, `name_ar`) VALUES
(4, '2026-03-01', 'Jour 1', 'Day 1', 'اليوم 1'),
(5, '2026-03-02', 'Jour 2', 'Day 2', 'اليوم 2'),
(6, '2026-03-03', 'Jour 3', 'Day 3', 'اليوم 3');

-- --------------------------------------------------------

--
-- Structure de la table `sponsors`
--

CREATE TABLE `sponsors` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `logo` varchar(255) NOT NULL,
  `website` varchar(255) DEFAULT NULL,
  `sort_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `sponsors`
--

INSERT INTO `sponsors` (`id`, `name`, `logo`, `website`, `sort_order`, `is_active`) VALUES
(8, 'tet', '1772107388_partner03.png', 'test', 0, 1),
(9, 'tets', '1772107397_partner04.png', 'test', 0, 1),
(10, 'testttts', 'sponsor_10_1772110058.png', 'tests', 0, 1);

-- --------------------------------------------------------

--
-- Structure de la table `visitors`
--

CREATE TABLE `visitors` (
  `id` int(11) NOT NULL,
  `visitor_code` varchar(100) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `prenom` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `fonction` varchar(150) NOT NULL,
  `wilaya` varchar(100) NOT NULL,
  `qr_scanned` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `visitors`
--

INSERT INTO `visitors` (`id`, `visitor_code`, `nom`, `prenom`, `email`, `fonction`, `wilaya`, `qr_scanned`, `created_at`, `updated_at`) VALUES
(5, 'AJS-8BBC5DBFC9', 'test', 'test', 'test@ghmd.df', 'test', '15', 0, '2026-02-25 08:41:37', '2026-02-25 08:41:37');

-- --------------------------------------------------------

--
-- Structure de la table `wilayas`
--

CREATE TABLE `wilayas` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `wilaya_code` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `wilayas`
--

INSERT INTO `wilayas` (`id`, `name`, `wilaya_code`) VALUES
(1, 'Adrar', '01'),
(2, 'Chlef', '02'),
(3, 'Laghouat', '03'),
(4, 'Oum El Bouaghi', '04'),
(5, 'Batna', '05'),
(6, 'Béjaïa', '06'),
(7, 'Biskra', '07'),
(8, 'Béchar', '08'),
(9, 'Blida', '09'),
(10, 'Bouira', '10'),
(11, 'Tamanrasset', '11'),
(12, 'Tébessa', '12'),
(13, 'Tlemcen', '13'),
(14, 'Tiaret', '14'),
(15, 'Tizi Ouzou', '15'),
(16, 'Alger', '16'),
(17, 'Djelfa', '17'),
(18, 'Jijel', '18'),
(19, 'Sétif', '19'),
(20, 'Saïda', '20'),
(21, 'Skikda', '21'),
(22, 'Sidi Bel Abbès', '22'),
(23, 'Annaba', '23'),
(24, 'Guelma', '24'),
(25, 'Constantine', '25'),
(26, 'Médéa', '26'),
(27, 'Mostaganem', '27'),
(28, 'M\'Sila', '28'),
(29, 'Mascara', '29'),
(30, 'Ouargla', '30'),
(31, 'Oran', '31'),
(32, 'El Bayadh', '32'),
(33, 'Illizi', '33'),
(34, 'Bordj Bou Arreridj', '34'),
(35, 'Boumerdès', '35'),
(36, 'El Tarf', '36'),
(37, 'Tindouf', '37'),
(38, 'Tissemsilt', '38'),
(39, 'El Oued', '39'),
(40, 'Khenchela', '40'),
(41, 'Souk Ahras', '41'),
(42, 'Tipaza', '42'),
(43, 'Mila', '43'),
(44, 'Aïn Defla', '44'),
(45, 'Naâma', '45'),
(46, 'Aïn Témouchent', '46'),
(47, 'Ghardaïa', '47'),
(48, 'Relizane', '48'),
(49, 'El M’Ghair', '49'),
(50, 'El Menia', '50'),
(51, 'Ouled Djellal', '51'),
(52, 'Bordj Badji Mokhtar', '52'),
(53, 'Béni Abbès', '53'),
(54, 'In Salah', '54'),
(55, 'In Guezzam', '55'),
(56, 'Touggourt', '56'),
(57, 'Djanet', '57'),
(58, 'El Bayadh', '58');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `events`
--
ALTER TABLE `events`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `exposants`
--
ALTER TABLE `exposants`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_email` (`email`),
  ADD UNIQUE KEY `exposant_code` (`exposant_code`),
  ADD KEY `pack` (`pack`);

--
-- Index pour la table `faq`
--
ALTER TABLE `faq`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `hero_countdown`
--
ALTER TABLE `hero_countdown`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `packs`
--
ALTER TABLE `packs`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `pack_features`
--
ALTER TABLE `pack_features`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_pack_features` (`pack_id`);

--
-- Index pour la table `schedule`
--
ALTER TABLE `schedule`
  ADD PRIMARY KEY (`id`),
  ADD KEY `day_id` (`day_id`);

--
-- Index pour la table `schedule_days`
--
ALTER TABLE `schedule_days`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `sponsors`
--
ALTER TABLE `sponsors`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `visitors`
--
ALTER TABLE `visitors`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD UNIQUE KEY `visitor_code` (`visitor_code`);

--
-- Index pour la table `wilayas`
--
ALTER TABLE `wilayas`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `events`
--
ALTER TABLE `events`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT pour la table `exposants`
--
ALTER TABLE `exposants`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT pour la table `faq`
--
ALTER TABLE `faq`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `hero_countdown`
--
ALTER TABLE `hero_countdown`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `packs`
--
ALTER TABLE `packs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT pour la table `pack_features`
--
ALTER TABLE `pack_features`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=51;

--
-- AUTO_INCREMENT pour la table `schedule`
--
ALTER TABLE `schedule`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT pour la table `schedule_days`
--
ALTER TABLE `schedule_days`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT pour la table `sponsors`
--
ALTER TABLE `sponsors`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT pour la table `visitors`
--
ALTER TABLE `visitors`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `pack_features`
--
ALTER TABLE `pack_features`
  ADD CONSTRAINT `fk_pack_features` FOREIGN KEY (`pack_id`) REFERENCES `packs` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `schedule`
--
ALTER TABLE `schedule`
  ADD CONSTRAINT `schedule_ibfk_1` FOREIGN KEY (`day_id`) REFERENCES `schedule_days` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

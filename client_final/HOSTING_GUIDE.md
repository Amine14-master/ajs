# Guide d'Hébergement o2switch - Algeria Job Summit 2026

Ce guide explique comment mettre en ligne votre projet sur votre hébergement o2switch. Les fichiers ont été nettoyés et restructurés pour que le site principal soit à la racine et l'administration dans le dossier `/admin`.

---

## 🏗️ Structure Finale
- `/` (Root) : Site Client (index.php, visiteurs.php, etc.)
- `/admin/` : Interface Administrateur
- `/assets/` : Assets partagés (CSS, JS, Images, PHP Config)
- `algeria_job_summit.sql` : Base de données à importer.

---

## 1. Préparation de la Base de Données (cPanel)
1. Connectez-vous à votre **cPanel o2switch**.
2. Allez dans **Bases de données** > **Bases de données MySQL**.
3. **Créer une nouvelle base** : ex : `votreuser_ajs_db`.
4. **Créer un utilisateur** : ex : `votreuser_admin` avec un mot de passe fort.
5. **Ajouter l'utilisateur à la base** : Sélectionnez l'utilisateur et la base, cliquez sur **Ajouter**, puis cochez **TOUT LES PRIVILÈGES**.

---

## 2. Importation des Données via phpMyAdmin
1. Toujours dans cPanel, ouvrez **phpMyAdmin**.
2. Sélectionnez votre nouvelle base de données à gauche.
3. Cliquez sur l'onglet **Importer**.
4. Sélectionnez le fichier `algeria_job_summit.sql` (présent à la racine du projet).
5. Cliquez sur **Exécuter**.

---

## 3. Transfert des Fichiers
1. Sélectionnez TOUS les fichiers du dossier actuel (sauf ce guide) et zippez-les (`archive.zip`).
2. Allez dans le **Gestionnaire de fichiers** de cPanel.
3. Allez dans le dossier **public_html**.
4. **Charger** (Upload) votre fichier `archive.zip`.
5. Faites un clic droit sur `archive.zip` et choisissez **Extraire** (Extract) directement dans `public_html`.

---

## 4. Configuration de la connexion (Config PHP)
Le site utilise un fichier de configuration UNIQUE partagé.
1. Dans le gestionnaire de fichiers, allez dans `assets/php/config.php`.
2. Modifiez les lignes suivantes avec vos identifiants créés à l'étape 1 :
   ```php
   define("DB_SERVER", "localhost"); // Toujours localhost sur o2switch
   define("DB_USER",   "votreuser_admin"); 
   define("DB_PASS",   "votre_mot_de_passe");
   define("DB_NAME",   "votreuser_ajs_db");
   ```
3. Enregistrez les modifications. L'admin et le site seront automatiquement configurés.

---

## 5. Accès au Site
- **Site Client** : `https://votre-domaine.dz/`
- **Admin Panel** : `https://votre-domaine.dz/admin/`

---

> [!NOTE]
> Le fichier `algeria_job_summit.sql` peut être supprimé du serveur une fois l'importation terminée pour plus de sécurité.

> [!TIP]
> Assurez-vous d'utiliser **PHP 8.1 ou supérieur** dans la section "Sélectionner une version de PHP" du cPanel.

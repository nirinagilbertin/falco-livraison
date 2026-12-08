# Falco Livraison

Plateforme de livraison et de gestion logistique permettant la gestion des demandes de livraison, l'affectation des livreurs, le suivi des colis, la gestion des paiements et le suivi des opérations.

## 1. Présentation du projet

Falco Livraison est une application composée de trois parties principales :

- **Frontend :** application web développée avec Angular 21.
- **Backend :** API REST développée avec Node.js et Express.js.
- **Base de données :** base de données relationnelle MySQL/MariaDB, administrée localement à l'aide de phpMyAdmin via XAMPP.

## 2. Prérequis

Avant de commencer l'installation, les logiciels suivants doivent être installés sur la machine :

| Logiciel           | Utilisation                                                      |
|---                 |---                                                               |
| Node.js et npm     | Exécution du backend et gestion des dépendances.                 |
| XAMPP              | Environnement de serveur local et gestion de la base de données. |
| Visual Studio Code | Édition et consultation du code source.                          |
| Microsoft Edge     | Accès à l'application web.                                       |

Les versions utilisées pendant le développement sont notamment :
- Node.js : 22.23.2
- npm : 11.19.1
- Angular : 21.2.x

## 3. Installation du projet

### 3.1. Installation de XAMPP

1. Télécharger XAMPP depuis le site officiel : https://www.apachefriends.org/fr/download.html
2. Installer XAMPP sur la machine.
3. Ouvrir le XAMPP Control Panel en tant qu'administrateur.
4. Démarrer les services suivants :
   - Apache
   - MySQL

Apache permet notamment d'accéder à phpMyAdmin, tandis que MySQL assure le fonctionnement du serveur de base de données fourni avec XAMPP.

### 3.2. Importation de la base de données

Le projet est fourni avec un fichier SQL contenant la structure et les données de la base de données.

Pour importer la base de données :

1. Ouvrir le XAMPP Control Panel et démarrer les services Apache et MySQL.
2. Ouvrir un navigateur web et accéder à phpMyAdmin :

   http://localhost/phpmyadmin

3. Créer une nouvelle base de données en utilisant le nom attendu par la configuration du backend.
4. Sélectionner la base de données créée.
5. Cliquer sur l'onglet **Importer**.
6. Cliquer sur **Choisir un fichier** et sélectionner le fichier `falco_livraison.sql` fourni avec le projet.
7. Cliquer sur **Importer** ou **Exécuter** pour lancer l'importation.
8. Vérifier que les tables de la base de données ont bien été créées.

Une fois l'importation terminée, la base de données est prête à être utilisée par le backend.

### 3.3. Installation du backend

1. Ouvrir un terminal dans le dossier du backend.
2. Exécuter la commande suivante pour installer les dépendances :

```bash
npm install
```

Cette commande installe les bibliothèques nécessaires au fonctionnement de l'API REST.

### 3.4. Installation du frontend

1. Ouvrir un autre terminal dans le dossier du frontend.
2. Exécuter la commande :

```bash
npm install
```

Cette commande installe les dépendances nécessaires à l'application Angular.

## 4. Configuration du projet

### 4.1. Configuration de la base de données

1. Ouvrir un navigateur web.
2. Accéder à phpMyAdmin à l'adresse :

http://localhost/phpmyadmin

3. Créer une base de données destinée au projet, en utilisant le nom attendu par la configuration du backend.
4. Sélectionner la base de données créée.
5. Accéder à l'onglet Importer.
6. Importer le fichier SQL fourni avec le projet : `falco_livraison.sql`.
7. Valider l'importation.

La base de données contient les tables nécessaires au fonctionnement de l'application.

### 4.2. Configuration du backend

Vérifier le fichier de configuration `.env` situé à la racine du backend.

Ce fichier contient les paramètres nécessaires à la connexion à la base de données ainsi que les paramètres de fonctionnement du serveur.

Vérifier notamment :
- L'adresse du serveur de base de données.
- Le port de connexion à MySQL.
- Le nom de la base de données.
- Le nom d'utilisateur et le mot de passe de la base de données.
- La clé secrète utilisée pour les jetons JWT.
- Le port d'écoute de l'API.

Les valeurs doivent correspondre à la configuration de XAMPP et aux paramètres attendus par le backend.

**Important :** utiliser le fichier `.env` fourni ou le modèle de configuration livré avec le projet. Ne pas remplacer arbitrairement les noms des variables d'environnement.

### 4.3. Configuration du frontend

Le frontend utilise le fichier `proxy.conf.json` pour rediriger les requêtes API vers le serveur backend pendant le développement.

Vérifier que l'adresse et le port du backend configurés dans ce fichier correspondent à ceux définis dans le backend.

## 5. Lancement du projet

Le lancement nécessite trois éléments : le serveur de base de données, le backend et le frontend.

### 5.1. Démarrage des services XAMPP

1. Ouvrir le XAMPP Control Panel en tant qu'administrateur.
2. Démarrer Apache.
3. Démarrer MySQL.

Vérifier que les deux services sont bien actifs.

### 5.2. Lancement du backend

Ouvrir un terminal dans le dossier du backend et exécuter :

```bash
npm run dev
```

Cette commande démarre le serveur backend en mode développement à l'aide de Nodemon.

### 5.3. Lancement du frontend

Ouvrir un deuxième terminal dans le dossier du frontend et exécuter :

```bash
npm start
```

Cette commande démarre le serveur de développement Angular avec la configuration du proxy API.

## 6. Accès à l'application

Une fois les services démarrés, ouvrir Microsoft Edge ou Mozilla Firefox et accéder à l'adresse suivante :

http://localhost:4200

L'interface web de Falco Livraison est alors accessible depuis le navigateur.

## 7. Ordre d'exécution

Pour assurer le bon fonctionnement de l'application, respecter l'ordre de démarrage suivant :

1. Démarrer XAMPP.
2. Démarrer Apache et MySQL.
3. Lancer le backend avec `npm run dev`.
4. Lancer le frontend avec `npm start`.
5. Ouvrir l'application à l'adresse `http://localhost:4200`.

## 8. Arrêt de l'application

Pour arrêter l'application :

1. Dans le terminal du frontend, appuyer sur `Ctrl + C`.
2. Dans le terminal du backend, appuyer sur `Ctrl + C`.
3. Arrêter les services Apache et MySQL depuis le XAMPP Control Panel.

## 9. Dépannage

**Problème :** impossible de se connecter à la base de données.

- Vérifier que MySQL est démarré dans XAMPP.
- Vérifier les paramètres de connexion dans le fichier `.env`.
- Vérifier que la base de données a bien été créée et importée.

**Problème :** l'interface web ne parvient pas à communiquer avec le backend.

- Vérifier que le backend est démarré.
- Vérifier la configuration du fichier `proxy.conf.json`.
- Vérifier que le port du backend est correctement configuré.

**Problème :** l'application frontend ne démarre pas.

- Vérifier que Node.js et npm sont installés.
- Vérifier que les dépendances ont été installées avec `npm install`.
- Vérifier les éventuels messages d'erreur affichés dans le terminal.

---

**Fin du guide d'installation et d'exécution — Falco Livraison**
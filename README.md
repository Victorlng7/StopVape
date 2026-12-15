# StopVape

StopVape est une application de suivi personnel de la consommation de cigarette
électronique et de cigarettes. Elle permet de consulter l'évolution de ses
habitudes à partir de relevés personnels. Elle ne constitue pas un outil médical.

## Fonctionnalités

- Créer un compte, se connecter et gérer une session personnelle.
- Enregistrer les taffes indiquées par le compteur de la cigarette électronique,
  le volume d'e-liquide consommé, le taux de nicotine, les cigarettes fumées,
  le niveau de manque (de 0 à 10) et les dépenses.
- Consulter des graphiques et des statistiques totales et moyennes sur les
  relevés.
- Calculer une recette d'e-liquide à partir du volume final, du taux de
  nicotine souhaité, du profil d'arôme et de son intensité.

Le parcours d'inscription prévoit une vérification par code à six chiffres.
Actuellement, l'API enregistre le code dans la base de données mais ne l'envoie
pas par e-mail.

## Technologies

- Vue 3, TypeScript et Vite
- Chart.js pour les graphiques
- PHP avec PDO pour l'API
- MariaDB (ou MySQL) pour les données
- Bun pour installer les dépendances et lancer l'interface

## Évolution prévue

Une migration prochaine du backend PHP vers Java avec Quarkus est prévue.

## Prérequis

- Bun et une version de Node.js acceptée par le projet (`^22.18.0` ou
  `>=24.12.0`)
- PHP avec les extensions `pdo_mysql` et `mbstring`
- MariaDB ou MySQL
- Bash et systemd pour utiliser le script de démarrage fourni

## Installation

### 1. Créer la base de données

À la racine du projet, connectez-vous à MariaDB :

```sh
mariadb -u root -p
```

Créez ensuite la base et un utilisateur dédié (remplacez le mot de passe) :

```sql
CREATE DATABASE stopvape CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'stopvape'@'127.0.0.1' IDENTIFIED BY 'choisir-un-mot-de-passe';
GRANT ALL PRIVILEGES ON stopvape.* TO 'stopvape'@'127.0.0.1';
EXIT;
```

Puis chargez le schéma :

```sh
mariadb -u root -p stopvape < db.sql
```

Vous pouvez remplacer `stopvape` par le nom de base de votre choix.

### 2. Configurer l'API

Créez `api/.env` avec les identifiants de votre base :

```dotenv
DB_HOST=127.0.0.1
DB_NAME=stopvape
DB_USER=stopvape
DB_PASS=choisir-un-mot-de-passe
APP_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

`api/.env` contient des informations locales et ne doit pas être ajouté à Git.

### 3. Configurer l'URL de l'API

Le serveur PHP de développement est lancé depuis le dossier `api`. Créez
`.env.local` à la racine du projet :

```dotenv
VITE_API_URL=http://localhost:8000/index.php
```

Cette URL est utilisée par l'interface pour communiquer avec l'API locale.

### 4. Installer les dépendances et démarrer

```sh
bun install
bash startProject.sh
```

Le script démarre MariaDB si nécessaire, puis l'API PHP et le serveur de
développement Vite. Ouvrez <http://localhost:5173>. Arrêtez les serveurs avec
`Ctrl+C` ; MariaDB reste active.

Le script utilise `systemctl` et peut demander les droits `sudo` pour démarrer
MariaDB. Pour lancer les serveurs manuellement, ouvrez deux terminaux :

```sh
# Terminal 1
cd api
php -S localhost:8000
```

```sh
# Terminal 2, à la racine du projet
bun dev
```

## Vérification et compilation

La commande suivante effectue la vérification TypeScript puis crée la version de
production dans `dist/` :

```sh
bun run build
```

Pour prévisualiser le build localement :

```sh
bun run preview
```

## Structure du projet

- `src/` : interface Vue, graphiques, statistiques et calcul de recette
- `api/` : API PHP et actions d'authentification et de gestion des relevés
- `db.sql` : schéma de la base de données
- `startProject.sh` : démarrage local de MariaDB, de l'API et de Vite

## Déploiement

Pour un déploiement, définissez `VITE_API_URL` avec l'URL de l'API et
`APP_ORIGINS` avec les origines autorisées. Servez l'application et l'API en
HTTPS, utilisez des identifiants de base de données dédiés et gardez les
fichiers `.env` hors du dépôt.

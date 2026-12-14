# Start It Up

Start It Up est une plateforme web dédiée aux startups tunisiennes et aux personnes qui souhaitent rejoindre leur écosystème. Elle rassemble dans une même interface des offres d’emploi, des événements professionnels et des ressources de conseil carrière.

Le projet comprend une interface React et une API REST Node.js. L’API stocke les comptes, les offres et les événements dans MongoDB.

## Pour qui ?

- **Candidats et ingénieurs** qui veulent découvrir des opportunités de carrière dans les startups.
- **Startups et recruteurs** qui souhaitent présenter des postes et des événements.
- **Membres de l’écosystème** qui cherchent des conseils et des informations sur les domaines du numérique et de l’innovation.

## Fonctionnalités

### Comptes et accès membre

- Formulaires d’inscription avec nom, adresse e-mail, mot de passe et biographie facultative.
- Connexion avec vérification du mot de passe et génération d’un jeton JWT.
- Stockage des mots de passe sous forme de hash avec `bcrypt`.
- Accès à une navigation membre après connexion dans l’interface.

### Offres d’emploi

- Consultation des offres enregistrées dans MongoDB.
- Affichage des détails et ajout progressif d’offres à la liste.
- Formulaire de publication d’une offre avec titre et description.
- Parcours de candidature depuis une offre, avec formulaire de coordonnées et sélection d’un CV.

### Événements

- Liste d’événements triée par date, avec titre, date, lieu, description et image.
- Affichage initial de quelques événements, avec option pour en voir davantage.
- Formulaire de création d’événement.
- Formulaire d’inscription à un événement dans l’interface.

### Découverte et accompagnement

- Accueil présentant les opportunités de l’écosystème startup tunisien.
- Page « À propos » qui expose la mission de la plateforme et les domaines concernés : développement web, analyse de données, design UI/UX et test logiciel.
- Conseils pratiques sur le CV, le réseautage, les entretiens, l’organisation d’une recherche d’emploi et l’apprentissage continu.
- Navigation entre l’accueil, les carrières, les événements, les conseils et la présentation du projet.

## Technologies

| Partie | Technologies |
| --- | --- |
| Interface | React 18, React Router, Axios, React Icons, CSS |
| API | Node.js, Express |
| Base de données | MongoDB, Mongoose |
| Comptes et sécurité des mots de passe | JSON Web Token, bcrypt |

## Démarrage local

### Prérequis

- Node.js et npm
- MongoDB local ou une URI MongoDB accessible

### 1. Configurer et lancer l’API

```bash
cd backend/BackendStartItUp
npm install
```

Copiez le modèle de configuration vers `.env` et adaptez les valeurs :

```bash
cp .env.example .env
```

Dans PowerShell, la commande équivalente est `Copy-Item .env.example .env`.

```env
MONGO_URI=mongodb://127.0.0.1:27017/startup
JWT_SECRET=remplacez-par-une-cle-secrete-longue
PORT=5000
```

Lancez le serveur en mode développement :

```bash
npm run dev
```

L’API écoute par défaut sur `http://localhost:5000`. Pour un lancement normal, utilisez `npm start`.

### 2. Lancer l’interface React

Dans un deuxième terminal, à la racine du projet :

```bash
cd frontend
npm install
npm start
```

L’application s’ouvre sur `http://localhost:3000`. Le frontend appelle actuellement l’API à `http://localhost:5000`.

## API

| Méthode | Route | Description |
| --- | --- | --- |
| `POST` | `/api/register` | Inscrire un utilisateur |
| `POST` | `/api/login` | Vérifier les identifiants et retourner un JWT |
| `GET` | `/api/posts` | Récupérer les offres |
| `POST` | `/api/posts` | Créer une offre |
| `POST` | `/api/posts/apply` | Ajouter une candidature à une offre |
| `GET` | `/api/events` | Récupérer les événements |
| `POST` | `/api/events` | Créer un événement |

## Organisation des fichiers

```text
.
├── backend/BackendStartItUp/
│   ├── controllers/         # Traitement des requêtes API
│   ├── models/              # Schémas MongoDB : utilisateur, offre, événement
│   ├── routes/              # Routes REST
│   ├── app.js               # Configuration et démarrage du serveur
│   └── .env.example         # Modèle de configuration local
└── frontend/
    ├── public/              # Page HTML et ressources publiques
    └── src/
        ├── pages/           # Pages et vues de l’application
        ├── styles/          # Styles CSS
        └── assets/          # Images et polices
```

## État actuel

Les comptes, les offres et les événements sont reliés à l’API et à MongoDB. Certaines interactions restent toutefois des prototypes côté interface : le formulaire de participation à un événement ne transmet pas encore les inscriptions au serveur, et le formulaire de candidature ne téléverse ni ne conserve encore le CV. La création d’offre utilise actuellement un identifiant de créateur défini dans le frontend. L’API autorise les requêtes CORS depuis toutes les origines par défaut.

Avant un déploiement public, il faudra notamment relier ces formulaires à l’API, protéger les routes de création et de candidature par authentification, configurer les origines CORS autorisées et définir des secrets de production.

## Licence

Aucune licence n’est encore définie pour ce projet.

# Restaurant App 🍕

Application mobile complète de restaurant avec React Native (Expo) et backend Node.js, développée entièrement en **JavaScript**.

## 🎨 Design

L'application est basée sur un design moderne avec une palette de couleurs orange/noir/blanc, respectant les principes UX/UI modernes avec :
- Grille 8pt pour l'espacement
- Bordures arrondies (8-16px)
- Élévations et ombres douces
- Composants UI réutilisables

## 📁 Structure du projet

```
restaurant-app/
├── app/                    # Application React Native (Expo + JavaScript)
│   ├── src/
│   │   ├── components/     # Composants UI réutilisables
│   │   ├── contexts/       # Contextes React (Theme)
│   │   ├── navigation/     # Navigation (Stack + Bottom Tabs)
│   │   ├── screens/        # Écrans (Auth, Main, Admin)
│   │   ├── services/       # Services API
│   │   ├── store/          # Redux Toolkit
│   │   └── theme/          # Thème global
│   ├── App.js
│   └── package.json
├── api/                    # Backend Node.js/Express
│   ├── src/
│   │   ├── middleware/     # Middleware (auth, errors)
│   │   ├── routes/         # Routes API REST
│   │   ├── index.js        # Serveur principal
│   │   └── seed.js         # Script de seed
│   ├── prisma/
│   │   └── schema.prisma   # Modèle de données
│   └── package.json
├── shared/                 # Types partagés
└── README.md
```

## Fonctionnalités

### Utilisateur
- ✅ Authentification (Login, Register, Forgot Password)
- ✅ Navigation (Home, Restaurants, Menu, Cart, Orders)
- ✅ Commandes avec panier multi-items
- ✅ Géolocalisation et suivi de livraison
- ✅ Paiement simulé
- ✅ Historique des commandes
- ✅ Profil utilisateur et adresses

### Admin
- ✅ Dashboard avec statistiques
- ✅ Gestion des restaurants (CRUD)
- ✅ Gestion du menu (CRUD)
- ✅ Suivi des commandes
- ✅ Gestion des utilisateurs

### Technique
- ✅ Backend Node.js/Express avec SQLite (JavaScript)
- ✅ Authentification JWT avec stockage sécurisé
- ✅ API REST documentée (Swagger)
- ✅ Géolocalisation avec react-native-maps
- ✅ Notifications locales
- ✅ Redux Toolkit pour la gestion d'état
- ✅ Design system moderne (orange/noir/blanc)

## 🚀 Installation et lancement

### Prérequis
- Node.js 18+
- Expo CLI (`npm install -g @expo/cli`)
- Android Studio ou Xcode (pour émulateurs)

### 1. Installation des dépendances
```bash
# Installation globale
npm run install:all

# Ou installation séparée
cd api && npm install
cd ../app && npm install
```

### 2. Configuration des variables d'environnement

**Backend (api/.env)**
```bash
cp api/.env.example api/.env
```

**Frontend (app/.env)**
```bash
cp app/.env.example app/.env
```

### 3. Base de données

```bash
cd api

# Générer le client Prisma
npm run db:generate

# Créer la base de données
npm run db:push

# Peupler avec des données de démonstration
npm run db:seed
```

### 4. Lancement

**Terminal 1 - Backend**
```bash
cd api
npm run dev
```

**Terminal 2 - Frontend**
```bash
cd app
npx expo start
```

## 📱 Utilisation

### Comptes de démonstration

**Administrateur**
- Email: `admin@restaurant.com`
- Mot de passe: `admin123`

**Client**
- Email: `customer@test.com`
- Mot de passe: `customer123`

### Fonctionnalités disponibles

**Pour les clients :**
- Parcourir les restaurants et menus
- Ajouter des articles au panier
- Passer des commandes
- Suivre les commandes en temps réel
- Gérer son profil et ses adresses

**Pour les administrateurs :**
- Dashboard avec statistiques
- Gestion des restaurants
- Gestion des menus
- Suivi des commandes
- Gestion des utilisateurs

## 🛠 Technologies utilisées

### Frontend (React Native)
- **Expo** - Plateforme de développement
- **React Navigation v6** - Navigation (Stack + Bottom Tabs)
- **Redux Toolkit** - Gestion d'état
- **Axios** - Requêtes HTTP
- **React Native Maps** - Cartes et géolocalisation
- **Expo Location** - Services de localisation
- **Expo Secure Store** - Stockage sécurisé
- **React Native Vector Icons** - Icônes

### Backend (Node.js)
- **Express.js** - Framework web
- **Prisma** - ORM pour SQLite
- **JWT** - Authentification
- **Bcrypt** - Hashage des mots de passe
- **Swagger** - Documentation API
- **CORS** - Gestion des CORS
- **Helmet** - Sécurité HTTP

## 📊 API Endpoints

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/me` - Profil utilisateur

### Restaurants
- `GET /api/restaurants` - Liste des restaurants
- `GET /api/restaurants/:id` - Détails d'un restaurant

### Menu
- `GET /api/menu/:restaurantId` - Menu d'un restaurant

### Commandes
- `POST /api/orders` - Créer une commande
- `GET /api/orders/my` - Mes commandes
- `PUT /api/orders/:id/status` - Changer le statut (admin)

### Avis
- `POST /api/reviews` - Ajouter un avis

### Utilisateurs (Admin)
- `GET /api/users` - Liste des utilisateurs

## 📋 Scripts disponibles

### Racine du projet
```bash
npm run dev          # Lancer backend + frontend
npm run install:all  # Installer toutes les dépendances
npm run lint         # Linter le code
npm run format       # Formater le code
```

### Backend (api/)
```bash
npm run dev          # Mode développement avec nodemon
npm run start        # Production
npm run db:generate  # Générer le client Prisma
npm run db:push      # Appliquer le schéma à la DB
npm run db:seed      # Peupler la DB
npm run db:studio    # Interface Prisma Studio
```

### Frontend (app/)
```bash
npm start            # Démarrer Expo
npm run android      # Lancer sur Android
npm run ios          # Lancer sur iOS
npm run web          # Lancer sur web
```

## 🎯 Fonctionnalités implémentées

### ✅ Authentification complète
- Inscription et connexion
- Stockage sécurisé des tokens
- Guards de rôle (Client/Admin)
- Écran mot de passe oublié

### ✅ Interface utilisateur
- Design moderne basé sur l'image fournie
- Composants UI réutilisables (Button, Input, Card)
- Navigation fluide avec React Navigation
- États de chargement et gestion d'erreurs

### ✅ Gestion des restaurants
- Liste des restaurants avec filtres
- Détails des restaurants et menus
- Système de notation et avis

### ✅ Système de commandes
- Panier multi-items avec recalculs
- Validation des commandes
- Coupons de réduction
- Suivi en temps réel

### ✅ Géolocalisation
- Cartes avec react-native-maps
- Suivi de livraison
- Calcul d'ETA simulé

### ✅ Interface administrateur
- Dashboard avec statistiques
- Gestion CRUD des restaurants
- Gestion des menus
- Suivi des commandes
- Gestion des utilisateurs

## 🔧 Développement

### Structure des composants
```javascript
// Exemple d'utilisation du thème
import { useTheme } from '../contexts/ThemeContext';

const MyComponent = () => {
  const theme = useTheme();
  
  const styles = StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      padding: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
    }
  });
};
```

### Gestion d'état avec Redux
```javascript
// Exemple d'utilisation du store
import { useDispatch, useSelector } from 'react-redux';
import { fetchRestaurants } from '../store/slices/restaurantSlice';

const MyScreen = () => {
  const dispatch = useDispatch();
  const { restaurants, isLoading } = useSelector(state => state.restaurants);
  
  useEffect(() => {
    dispatch(fetchRestaurants());
  }, [dispatch]);
};
```

## 📝 Notes de développement

- **Langage** : JavaScript pur (pas de TypeScript)
- **Base de données** : SQLite avec Prisma ORM
- **Authentification** : JWT avec Expo Secure Store
- **Navigation** : React Navigation v6
- **État global** : Redux Toolkit
- **Styling** : StyleSheet avec système de thème
- **API** : REST avec documentation Swagger

## 🐛 Dépannage

### Problèmes courants

**Erreur de connexion API**
- Vérifier que le backend est démarré sur le port 3000
- Vérifier la variable `API_BASE_URL` dans l'app

**Problèmes de base de données**
```bash
cd api
rm dev.db  # Supprimer la DB
npm run db:push  # Recréer
npm run db:seed  # Repeupler
```

**Problèmes Expo**
```bash
npx expo install --fix  # Réparer les dépendances
npx expo start --clear  # Vider le cache
```

## 📄 Licence

Ce projet est développé à des fins éducatives et de démonstration.

# 🚀 Démarrage Rapide - Restaurant App

## Installation en 5 minutes

### 1. Cloner et installer
```bash
cd restaurant-app
npm run install:all
```

### 2. Configurer l'environnement
```bash
# Backend
cp api/.env.example api/.env

# Frontend  
cp app/.env.example app/.env
```

### 3. Base de données
```bash
cd api
npm run db:generate
npm run db:push
npm run db:seed
```

### 4. Lancer l'application
```bash
# Terminal 1 - Backend
cd api && npm run dev

# Terminal 2 - Frontend
cd app && npx expo start
```

## 📱 Comptes de test

**Admin**
- Email: `admin@restaurant.com`
- Password: `admin123`

**Client**
- Email: `customer@test.com` 
- Password: `customer123`

## 🎯 Fonctionnalités principales

### Client
- ✅ Parcourir restaurants et menus
- ✅ Panier et commandes
- ✅ Suivi de livraison avec carte
- ✅ Profil et historique

### Admin
- ✅ Dashboard avec stats
- ✅ Gestion restaurants/menus
- ✅ Suivi des commandes
- ✅ Gestion utilisateurs

## 🛠 Technologies

- **Frontend**: React Native (Expo) + JavaScript
- **Backend**: Node.js + Express + JavaScript  
- **Database**: SQLite + Prisma
- **State**: Redux Toolkit
- **Auth**: JWT + Expo Secure Store
- **Maps**: React Native Maps
- **UI**: Design system orange/noir/blanc

## 📚 Documentation

- API: `http://localhost:3000/api-docs`
- README complet: `./README.md`

## 🐛 Problèmes ?

```bash
# Reset database
cd api && rm dev.db && npm run db:push && npm run db:seed

# Clear Expo cache
cd app && npx expo start --clear
```

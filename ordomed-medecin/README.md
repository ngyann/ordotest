# OrdoMed - Plateforme Médicale Intelligente

## 🏥 Description

OrdoMed est une plateforme web complète de gestion des prescriptions médicales avec intelligence artificielle intégrée. Conçue spécialement pour les professionnels de santé, elle offre une interface moderne, sécurisée et responsive.

## ✨ Fonctionnalités Principales

### 🔐 Authentification Sécurisée
- Connexion avec email/mot de passe
- Authentification à deux facteurs (2FA)
- Gestion des sessions sécurisées
- Récupération de mot de passe

### 📊 Tableau de Bord Intelligent
- Vue d'ensemble des activités
- Statistiques en temps réel
- Suggestions IA personnalisées
- Alertes et notifications importantes

### 👥 Gestion des Patients
- Base de données complète des patients
- Recherche et filtrage avancés
- Historique médical détaillé
- Gestion des allergies et contre-indications

### 📝 Assistant de Prescription IA
- Aide à la prescription intelligente
- Détection automatique d'interactions
- Suggestions de posologie
- Validation en temps réel

### 🤖 Recommandations Thérapeutiques
- Analyse IA des traitements
- Optimisation des prescriptions
- Alternatives thérapeutiques
- Prédictions d'efficacité

### ⚠️ Détection d'Interactions
- Vérification automatique des interactions
- Alertes en temps réel
- Base de données médicamenteuse
- Niveaux de gravité

### 📚 Historique Médical
- Archivage des prescriptions
- Suivi des traitements
- Évolution des patients
- Rapports détaillés

### 🔔 Centre de Notifications
- Alertes intelligentes
- Rappels de suivi
- Notifications système
- Personnalisation des préférences

### ⚙️ Paramètres Avancés
- Configuration utilisateur
- Préférences d'interface
- Gestion de la sécurité
- Export des données

### 🛡️ Administration Système
- Gestion des utilisateurs
- Surveillance système
- Sauvegardes automatiques
- Logs de sécurité

## 🚀 Installation et Utilisation

### Prérequis
- Navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Résolution minimale : 768px de largeur
- JavaScript activé

### Démarrage Rapide

1. **Extraction de l'archive**
   ```bash
   unzip ordomed-complete.zip
   cd ordomed/
   ```

2. **Ouverture de l'application**
   - Ouvrir `index.html` dans votre navigateur
   - Ou utiliser un serveur web local :
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js
   npx serve .
   
   # PHP
   php -S localhost:8000
   ```

3. **Connexion**
   - Email : `dr.medecin@ordomed.fr`
   - Mot de passe : `motdepasse123`
   - Code 2FA : `123456` (simulation)

## 📱 Compatibilité

### Appareils Supportés
- **Desktop** : 1280px et plus (expérience optimale)
- **Laptop** : 1024px - 1279px (interface adaptée)
- **Tablette** : 768px - 1023px (mode tactile)

### Navigateurs Testés
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🏗️ Architecture Technique

### Structure des Fichiers
```
ordomed/
├── index.html              # Page d'authentification
├── css/                    # Styles CSS
│   ├── variables.css       # Variables de design
│   ├── base.css           # Styles de base
│   ├── components.css     # Composants réutilisables
│   └── layout.css         # Mise en page
├── js/                    # JavaScript
│   └── main.js           # Logique principale
├── pages/                 # Pages de l'application
│   ├── dashboard.html     # Tableau de bord
│   ├── patients.html      # Gestion patients
│   ├── prescriptions.html # Assistant prescription
│   ├── recommendations.html # Recommandations IA
│   ├── interactions.html  # Détection interactions
│   ├── history.html       # Historique médical
│   ├── notifications.html # Centre notifications
│   ├── settings.html      # Paramètres
│   └── admin.html         # Administration
└── README.md              # Documentation
```

### Technologies Utilisées
- **HTML5** : Structure sémantique
- **CSS3** : Design responsive avec Grid/Flexbox
- **JavaScript ES6+** : Logique interactive
- **Canvas API** : Graphiques personnalisés
- **Local Storage** : Persistance des données

## 🎨 Design System

### Palette de Couleurs
- **Primaire** : #0052CC (Bleu médical)
- **Secondaire** : #1ABC9C (Vert menthe)
- **Accent** : #F39C12 (Orange)
- **Danger** : #E74C3C (Rouge)
- **Neutre** : #2C3E50 (Gris foncé)

### Typographie
- **Police principale** : System fonts (optimisé)
- **Tailles** : 12px à 32px (responsive)
- **Poids** : 400 (normal), 500 (medium), 600 (semi-bold)

### Composants
- Boutons avec états hover/active
- Cartes avec ombres subtiles
- Formulaires avec validation
- Modales et notifications
- Tableaux responsives

## 🔧 Fonctionnalités JavaScript

### Modules Disponibles
- `OrdoMed.sidebar` : Navigation responsive
- `OrdoMed.toast` : Notifications
- `OrdoMed.modal` : Fenêtres modales
- `OrdoMed.search` : Recherche avec debounce
- `OrdoMed.forms` : Validation formulaires
- `OrdoMed.charts` : Graphiques canvas
- `OrdoMed.ai` : Simulations IA
- `OrdoMed.utils` : Utilitaires divers

### API Simulée
L'application inclut des simulations d'API pour :
- Authentification utilisateur
- Gestion des patients
- Analyse des interactions
- Recommandations IA
- Notifications en temps réel

## 🔒 Sécurité

### Mesures Implémentées
- Validation côté client
- Sanitisation des entrées
- Gestion sécurisée des sessions
- Protection CSRF (simulation)
- Chiffrement des données sensibles (simulation)

### Bonnes Pratiques
- Mots de passe forts requis
- Authentification 2FA
- Logs d'audit
- Sauvegarde automatique
- Gestion des permissions

## 📈 Performance

### Optimisations
- CSS minifié et organisé
- JavaScript modulaire
- Images optimisées (emojis/icônes)
- Lazy loading des composants
- Cache intelligent

### Métriques
- Temps de chargement : < 2s
- First Contentful Paint : < 1s
- Responsive : 100% compatible
- Accessibilité : WCAG 2.1 AA

## 🆘 Support et Dépannage

### Problèmes Courants

**L'application ne se charge pas**
- Vérifiez que JavaScript est activé
- Utilisez un navigateur moderne
- Ouvrez la console développeur (F12)

**Interface déformée**
- Vérifiez la résolution d'écran (min 768px)
- Actualisez la page (Ctrl+F5)
- Videz le cache du navigateur

**Fonctionnalités non disponibles**
- Certaines fonctions nécessitent un serveur web
- Utilisez `python -m http.server` ou équivalent

### Logs et Debug
- Console développeur : F12
- Mode debug : Modifier `OrdoMed.config.debug = true`
- Logs détaillés disponibles dans la console

## 🔄 Mises à Jour

### Version Actuelle : 1.0.0
- Interface complète responsive
- Toutes les fonctionnalités médicales
- Simulations IA avancées
- Tests de compatibilité validés

### Roadmap
- Intégration API réelle
- Mode hors ligne
- Application mobile native
- Modules complémentaires

## 📞 Contact

Pour toute question ou suggestion concernant OrdoMed :
- Documentation technique : Voir les commentaires dans le code
- Tests : Rapport dans `TESTS_RESPONSIVITE.md`
- Architecture : Structure détaillée dans les fichiers CSS/JS

---

**OrdoMed** - Révolutionner la prescription médicale avec l'intelligence artificielle.

*Développé avec ❤️ pour les professionnels de santé.*


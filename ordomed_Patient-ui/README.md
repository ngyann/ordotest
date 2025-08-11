# OrDoMed - Interface Utilisateur Patient

## Description du Projet

OrDoMed est une application mobile de santé destinée aux patients. Ce projet contient l'ensemble des interfaces utilisateur côté patient, développées en HTML5/CSS3 pur avec un design responsive mobile-first.

## Architecture du Projet

```
ordomed-ui/
├── README.md
├── index.html                          # Page d'accueil avec navigation
├── assets/
│   └── css/
│       ├── global.css                  # Styles globaux et variables CSS
│       └── base-template.html          # Template HTML de base
└── src/
    └── app/
        └── components/
            ├── uc005_auth.html         # Authentification (inscription/connexion)
            ├── uc005_auth.css
            ├── uc005_profile.html      # Profil patient
            ├── uc005_profile.css
            ├── uc006_search_doctor.html # Recherche médecin
            ├── uc006_search_doctor.css
            ├── uc006_evaluate_doctor.html # Évaluation médecin
            ├── uc006_evaluate_doctor.css
            ├── uc006_health_themes.html # Thèmes santé éducatifs
            ├── uc006_health_themes.css
            ├── uc007_prescriptions.html # Prescriptions médicales
            ├── uc007_prescriptions.css
            ├── uc008_emergency_services.html # Services d'urgence
            └── uc008_emergency_services.css
```

## Interfaces Développées

### 1. Authentification (UC005)
**Fichiers :** `uc005_auth.html` / `uc005_auth.css`

**Fonctionnalités :**
- Formulaire d'inscription patient (nom, prénom, email, téléphone, mot de passe)
- Formulaire de connexion (email, mot de passe)
- Bouton "Mot de passe oublié"
- Validation en temps réel des champs
- Design responsive avec animations

### 2. Profil Patient (UC005)
**Fichiers :** `uc005_profile.html` / `uc005_profile.css`

**Fonctionnalités :**
- Informations personnelles modifiables
- Données médicales (poids, âge, taille, groupe sanguin, allergies)
- Section pour enregistrer une tierce personne
- Upload de photo de profil
- Historique des modifications

### 3. Recherche Médecin (UC006)
**Fichiers :** `uc006_search_doctor.html` / `uc006_search_doctor.css`

**Fonctionnalités :**
- Barre de recherche avec filtres avancés
- Filtres par spécialité et localisation
- Liste de résultats avec photo, nom, spécialité, note
- Géolocalisation pour trouver les médecins proches
- Système de favoris

### 4. Évaluation Médecin (UC006)
**Fichiers :** `uc006_evaluate_doctor.html` / `uc006_evaluate_doctor.css`

**Fonctionnalités :**
- Profil détaillé du médecin
- Système de notation par étoiles (note globale + critères détaillés)
- Zone de commentaire avec compteur de caractères
- Options de recommandation
- Affichage des avis récents d'autres patients

### 5. Prescriptions (UC007)
**Fichiers :** `uc007_prescriptions.html` / `uc007_prescriptions.css`

**Fonctionnalités :**
- Liste des ordonnances avec statut (en cours, terminée, expirée)
- Informations détaillées par prescription (médecin, médicaments, posologie)
- Actions : Télécharger, Imprimer, Demander suivi
- Filtres et tri des prescriptions
- Scanner d'ordonnance (simulation)

### 6. Services d'Urgence (UC008)
**Fichiers :** `uc008_emergency_services.html` / `uc008_emergency_services.css`

**Fonctionnalités :**
- Numéros d'urgence (15, 17, 18, 112) avec appel direct
- Demande d'ambulance avec géolocalisation
- Prélèvement à domicile
- Carte interactive des pharmacies de garde
- Téléconsultation d'urgence
- Informations sur les premiers secours

### 7. Thèmes Santé Éducatifs (UC006)
**Fichiers :** `uc006_health_themes.html` / `uc006_health_themes.css`

**Fonctionnalités :**
- Catégories de santé (nutrition, exercice, santé mentale, etc.)
- Articles en vedette avec système de notation
- Recherche et filtrage des contenus
- Système de favoris
- Newsletter santé
- Temps de lecture estimé

## Spécifications Techniques

### Design System

**Palette de couleurs :**
- Bleu médical principal : `#007BFF`
- Blanc pur : `#FFFFFF`
- Gris clair : `#F5F5F5`
- Vert menthe (validation) : `#28A745`
- Couleurs d'état : rouge erreur, orange warning

**Typographie :**
- Police principale : "Poppins", sans-serif
- Tailles responsives avec variables CSS
- Hiérarchie claire des titres

**Responsive Design :**
- Mobile-first approach
- Breakpoints : 480px, 768px, 1024px
- Flexbox et CSS Grid pour les layouts
- Touch-friendly (boutons min 44px)

### Technologies Utilisées

- **HTML5** sémantique avec structure accessible
- **CSS3** pur avec variables personnalisées
- **JavaScript** vanilla pour les interactions
- **Font Awesome** pour les icônes
- **LocalStorage** pour la persistance des données

### Fonctionnalités Techniques

**Accessibilité :**
- Navigation au clavier
- États de focus visibles
- Contraste suffisant
- Textes alternatifs pour les images

**Performance :**
- CSS optimisé avec variables
- Images optimisées (placeholders)
- Animations fluides avec `transform`
- Lazy loading simulé

**PWA Ready :**
- Meta tags pour mobile
- Manifest.json compatible
- Service Worker ready

## Installation et Utilisation

### Prérequis
- Navigateur web moderne
- Serveur web local (optionnel)

### Lancement
1. Cloner ou télécharger le projet
2. Ouvrir `index.html` dans un navigateur
3. Naviguer entre les différentes interfaces

### Intégration Angular
Les fichiers sont prêts pour l'intégration dans un projet Angular :
- HTML dans `src/app/components/`
- CSS associé à chaque composant
- Classes CSS bien nommées pour le binding

## Structure CSS

### Variables Globales (`global.css`)
```css
:root {
  --primary-blue: #007BFF;
  --success-green: #28A745;
  --error-red: #DC3545;
  --warning-orange: #FFC107;
  --white: #FFFFFF;
  --light-gray: #F5F5F5;
  --medium-gray: #DEE2E6;
  --dark-gray: #6C757D;
  --text-dark: #212529;
  
  --font-family: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 1.875rem;
  
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;
  --spacing-2xl: 3rem;
  
  --border-radius-sm: 0.25rem;
  --border-radius-md: 0.5rem;
  --border-radius-lg: 0.75rem;
  --border-radius-xl: 1rem;
  --border-radius-full: 50%;
  
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.15);
  
  --transition-fast: 0.15s ease;
  --transition-normal: 0.3s ease;
}
```

### Classes Utilitaires
- `.container` : Conteneur responsive
- `.btn`, `.btn-primary`, `.btn-outline` : Boutons
- `.form-input`, `.form-label` : Éléments de formulaire
- `.d-flex`, `.justify-between`, `.align-center` : Flexbox
- `.text-center`, `.text-left`, `.text-right` : Alignement texte

## Compatibilité

### Navigateurs Supportés
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Appareils Testés
- iPhone (iOS 14+)
- Android (Chrome 90+)
- Tablettes (iPad, Android)
- Desktop (1024px+)

## Maintenance et Évolution

### Ajout d'une Nouvelle Page
1. Créer les fichiers HTML/CSS dans `src/app/components/`
2. Suivre la structure du template de base
3. Utiliser les variables CSS globales
4. Ajouter la navigation dans `index.html`

### Modification du Design System
1. Modifier les variables dans `global.css`
2. Les changements se propagent automatiquement
3. Tester sur toutes les pages

### Optimisations Futures
- Minification CSS/JS
- Optimisation des images
- Service Worker pour le cache
- Tests automatisés

## Conformité et Standards

### Respect des Exigences
✅ HTML5 sémantique  
✅ CSS pur (pas de framework)  
✅ Design responsive mobile-first  
✅ Icônes FontAwesome  
✅ Effets hover/active  
✅ Classes prêtes pour Angular  
✅ Commentaires dans le code  
✅ 7 interfaces complètes  

### Standards Web
- W3C HTML5 valide
- CSS3 moderne
- Accessibilité WCAG 2.1 AA
- Performance optimisée
- SEO friendly

## Support

Pour toute question ou amélioration, consulter la documentation technique ou contacter l'équipe de développement OrDoMed.

---

**Version :** 1.0.0  
**Date :** Janvier 2024  
**Équipe :** OrDoMed Development Team


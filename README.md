# Dar Atlas | Site vitrine de restaurant

Site vitrine responsive pour un restaurant marocain fictif : menu filtrable, galerie photos, horaires et formulaire de réservation.

🔗 **Demo live :** https://zyrex1a.github.io/restaurant-vitrine/

## Aperçu

| Accueil | Menu | Mobile |
|---|---|---|
| ![Accueil](screenshots/hero.png) | ![Menu](screenshots/menu.png) | ![Mobile](screenshots/mobile.png) |

## Fonctionnalités
- Section d'accueil avec image plein écran et boutons d'action
- Menu par catégories (entrées, plats, desserts)
- Filtre par catégorie et recherche en direct (insensible aux accents)
- Galerie photos avec lightbox
- Horaires d'ouverture et coordonnées
- Formulaire de réservation avec validation côté client (nom, email, date, nombre de personnes)
- Design responsive (mobile, tablette, desktop) et menu hamburger
- Images optimisées et chargement différé (lazy loading)

## Technologies
HTML5, CSS3, Bootstrap 5, JavaScript (ES6), jQuery

## Lancer en local
```bash
git clone https://github.com/zyrex1a/restaurant-vitrine.git
cd restaurant-vitrine
# ouvrir index.html dans le navigateur
```

## Structure du projet
```
restaurant-vitrine/
├── css/style.css
├── js/main.js
├── img/
├── screenshots/
└── index.html
```

## Workflow Git
Une branche par fonctionnalité, fusionnée via Pull Request :
`setup` → `hero` → `menu` → `menu-filter` → `gallery` → `hours-contact` → `responsive` → `docs-deploy`

## Limites
Le formulaire de réservation est une simulation : la validation est faite côté client, mais aucune donnée n'est envoyée à un serveur.

## Auteur
**Zakaria Oulharir**, étudiant en Développement Digital (Web Full Stack)
GitHub : [zyrex1a](https://github.com/zyrex1a) · [LinkedIn](https://www.linkedin.com/in/zakaria-oulharir-8337b5451)
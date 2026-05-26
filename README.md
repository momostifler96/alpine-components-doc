# Alpine Components — Documentation

Site de documentation de [`@momoledev/alpine-components`](https://www.npmjs.com/package/@momoledev/alpine-components), construit avec [Starlight (Astro)](https://starlight.astro.build).

---

## Prérequis

- **Node.js** 18+ (recommandé : 20 LTS)
- **npm** 9+
- ou **Docker** + **Docker Compose**

---

## Développement local (Node.js)

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev
```

Le site est disponible sur [http://localhost:4321](http://localhost:4321) avec hot reload.

### Autres commandes

| Commande | Description |
|---|---|
| `npm run dev` | Serveur de développement (hot reload) sur `:4321` |
| `npm run build` | Build statique → `dist/` |
| `npm run preview` | Prévisualiser le build `dist/` en local |

---

## Développement local (Docker)

```bash
# Hot reload sur http://localhost:4321
docker compose up dev
```

Le dossier courant est monté en volume — les modifications sont reflétées instantanément sans rebuild.

---

## Build de production (Docker)

```bash
# Build l'image nginx multi-stage
docker build -t momoledev/alpine-components-docs .

# Lancer sur http://localhost:8080
docker run -p momoledev/alpine-components-docs
```

Ou via Compose :

```bash
docker compose --profile prod up prod
```

---

## Structure

```
src/
  content/docs/
    index.mdx               # Page d'accueil (splash)
    guide/                  # Démarrage : intro, install, style, CDN, architecture, skill
    composants/             # Un fichier par composant Alpine
    integration/            # Laravel + Vite, Livewire 3
  styles/custom.css         # Couleurs accent Starlight (indigo)
  assets/                   # Logos SVG light/dark
  content.config.ts         # Schéma collections Astro 5
astro.config.mjs            # Config Starlight (sidebar, socials, i18n)
Dockerfile                  # Multi-stage : node build → nginx
docker-compose.yml          # dev (hot reload :4321) + prod (nginx :8080)
```

---

## Lien avec le package

Ce dossier est indépendant du package npm. Le package source se trouve à la racine du dépôt (`src/`, `dist/`). Pour publier une mise à jour du package, voir le [`README.md`](../README.md) principal.

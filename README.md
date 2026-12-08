# Haayo — site vitrine

Site de présentation de **Haayo**, la plateforme de covoiturage interrégional au Sénégal
(Haayo by ALD Compagnie) : services, véhicules, fonctionnement, sécurité, espace conducteurs,
FAQ et liens vers les applications.

Technologies : TanStack Start (React 19, rendu serveur), Vite, Tailwind CSS v4, Nitro.

## Démarrer

Il faut Node.js 22 ou plus récent.

```sh
npm install
npm run dev
```

## Commandes

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production dans `.output/` |
| `node .output/server/index.mjs` | Lancer le site construit (port via `PORT`) |
| `npm run lint` | Vérification du code (Oxlint) |
| `npm test` | Tests (Vitest) |
| `npx tsc --noEmit` | Vérification des types |

## Modifier le contenu

- Liens des stores, promotion, email de contact, menu : `src/lib/site-config.ts`.
- Sections de la page : `src/components/site/`.
- Images : `src/assets/images/`.
- Couleurs et thème : `src/styles.css`.

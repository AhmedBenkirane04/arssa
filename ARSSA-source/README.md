# ARSSA

Site vitrine bilingue autonome. React, Vite, Tailwind CSS, Inter Variable, Lucide React et Framer Motion. Le catalogue, les commandes et les comptes de la démo ne sont reliés à aucun service externe. Les vidéos et les captures sont des copies locales.

## Développement

Utiliser Node.js 22.12+ ou 24 et npm. Depuis le dossier qui contient package.json, exécuter les commandes suivantes.

    npm ci
    npm run dev

En production, les deux langues sont pré-rendues dans dist/index.html (anglais par défaut) et dist/fr/index.html (français). Pour vérifier le résultat localement, exécuter successivement

    npm run build
    npm run preview

## Configuration

Copier .env.example dans .env.local ou ajouter les valeurs dans les paramètres Vercel du projet. Toutes les variables VITE_ sont publiques. Ne jamais y placer une clé ou un jeton. Reconstruire le site après tout changement.

| Variable | Utilisation |
| --- | --- |
| VITE_SITE_URL | Origine publique HTTPS du site, sans chemin. Active les URL canoniques, les liens hreflang et le sitemap. |
| VITE_CALENDLY_URL | Adresse HTTPS de la page de rendez-vous calendly.com de l’agence. Le calendrier est chargé seulement à la demande. |
| VITE_CONTACT_EMAIL | Remplace l’adresse provisoire ahmedbenkiran30@gmail.com définie dans src/config.js. Adresse publique affichée dans la rubrique contact. Sans calendrier, ouvre aussi le client de messagerie pour envoyer le résumé. |
| VITE_PRICE_CONNECT_FR et VITE_PRICE_CONNECT_EN | Texte tarifaire localisé de l’offre d’intégration. Préciser la devise et les conditions. |
| VITE_PRICE_BUILD_FR et VITE_PRICE_BUILD_EN | Texte tarifaire localisé de l’offre de création. |

Sans calendrier ni adresse, le résumé de projet reste dans le navigateur. Aucune demande n’est enregistrée et aucun message n’est envoyé. Sans tarif, le site indique « Sur devis » ou « Custom quote ».

## Vercel

Importer ce dossier comme projet Vite avec Node 24. Garder npm run build et le répertoire dist. Le fichier vercel.json contient la configuration. Prévisualiser / et /fr/, tester le calendrier et vérifier les coordonnées avant publication. Le site ne requiert ni serveur VAREN ni base de données. Le dossier dist peut aussi être servi par un hébergeur statique.

## Contenus

- src/copy.js contient les deux langues.
- src/Dashboard.jsx représente les données fictives de la démo et une moyenne glissante sur cinq jours. Les onglets ouvrent les captures ou le film associé.
- public/media contient les vidéos de 90 s en français et en anglais, le format vertical de 30 s en anglais et les visuels originaux de démonstration. Les sous-titres sont incrustés dans les films.
- Les captures affichent l’interface de VAREN dans sa langue d’origine. La boutique est illustrée avec des clients et des commandes fictifs. Les chiffres ne constituent ni une promesse ni des résultats d’agence.

Avant la mise en ligne, renseigner les coordonnées et les mentions propres à l’entité qui exploite le site, puis vérifier les paramètres de confidentialité du service de réservation.

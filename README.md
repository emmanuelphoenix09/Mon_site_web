# Portfolio Emmanuel Pakou

Le dépôt sépare le site web et l'application Android d'administration :

- [`website/`](website/) contient les pages publiques, leurs ressources, le CMS
  web et le schéma Supabase. La configuration Netlify à la racine de ce dossier
  Mon site publie uniquement `website/` ; `website/netlify.toml` permet aussi
  de publier le contenu de `website/` comme racine d'un dépôt web séparé.
- [`android-app/`](android-app/) est le dépôt GitHub séparé, consacré à l'APK.
  Il contient le wrapper Capacitor, une copie des sources d'administration
  nécessaires à l'application et son propre `.github/workflows/`.

## Mise à jour du site et de Netlify

Le fichier `netlify.toml` configure `website/` comme dossier de publication
sans commande de build. Dans Netlify, connecte le dépôt GitHub
`emmanuelphoenix09/Mon_site_web`, branche `main`, avec `website` comme dossier
de publication. Le dépôt `Mon_site`, séparé, est réservé à l'application
Android et ne doit pas servir de source au site web.

Les notes propres au site se trouvent dans
[`website/readme.md`](website/readme.md).

## Application Android privée

L'application copie l'administration web de `website/admin/` et la
configuration Supabase publique de `website/js/supabase.js`. Supabase Auth et
les règles RLS continuent de protéger les modifications ; une clé
`service_role` ne doit jamais être ajoutée au dépôt ou à l'application.

Le workflow `android-app/.github/workflows/build-android.yml` construit un APK `debug`
lorsqu'une partie de l'application change et permet aussi un lancement manuel
dans GitHub Actions. L'APK de test est disponible dans les artifacts de
l'exécution réussie pendant 14 jours. Un APK destiné à une diffusion plus large
nécessite une signature Android `release`.

Pour préparer le projet Android en local, avec Node.js, JDK 21 et Android SDK :

```powershell
cd android-app
npm ci
npm run mobile:prepare
npx cap add android
npx cap open android
```

La construction automatique de l'APK est effectuée par GitHub Actions quand le
dépôt GitHub a pour racine `android-app/`.

## Sécurité du dépôt

Le dépôt GitHub doit rester privé. La configuration locale contient la clé
Supabase publique destinée au navigateur ; ne partage pas de mot de passe,
jeton d'accès, clé privée ni clé `service_role`.

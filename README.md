# PhoenixArt — Portfolio

Ce dépôt contient le site statique PhoenixArt dans [`website/`](website/).
Il comprend les pages publiques, le catalogue, les ressources locales et
l'administration web liée à Supabase.

## Déploiement Netlify

La configuration [`netlify.toml`](netlify.toml) à la racine publie `website/`
sans commande de build. Pour le déploiement continu, le site Netlify doit être
connecté au dépôt `emmanuelphoenix09/Mon_site_web`, à la branche `main`, avec
`website` comme dossier de publication et une commande de build vide.

La connexion du dépôt, de la branche et le déclenchement automatique sont gérés
dans les paramètres Netlify ; ils ne peuvent pas être configurés par ce fichier
seul.

## Contenu et tests

Les pages et notes du site sont décrites dans
[`website/readme.md`](website/readme.md). Les scripts sont en JavaScript natif ;
il n'y a pas de compilation nécessaire pour publier les fichiers statiques.
Les données dynamiques du portfolio sont lues depuis Supabase avec une clé
publishable. Ne jamais ajouter de clé `service_role`, mot de passe ou jeton
privé au dépôt.

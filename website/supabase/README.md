# Supabase — Portfolio Emmanuel

Cette migration prépare le backend du portfolio sans déplacer ni modifier les
pages publiques existantes.

## Migration incluse

`migrations/20261007120000_initial_portfolio_cms.sql` crée :

- les profils, projets, catégories, images, technologies et relations ;
- les compétences, services, expériences, liens sociaux et réglages ;
- l’import des contenus existants dans `seed.sql` ;
- les index et les champs `updated_at` automatiques ;
- les politiques RLS : lecture publique limitée au contenu publié/visible et
  écriture réservée aux utilisateurs explicitement autorisés ;
- le bucket public `portfolio`, avec téléversement limité aux administrateurs
  et aux dossiers `profile/`, `projects/` et `services/`.

Le bucket est public en lecture car les images et le CV du portfolio sont
destinés au site public. Ne placez jamais de document privé dans ce bucket.

## Application dans Supabase

1. Créez un projet Supabase.
2. Ouvrez le SQL Editor du projet et exécutez la migration complète.
3. Exécutez ensuite `seed.sql` pour importer les données actuellement
   renseignées sur le site. Le script évite de créer de nouveau les projets,
   images, compétences, services et profil déjà présents.
4. Dans Authentication, créez l’utilisateur qui administrera le site.
5. Dans le SQL Editor, accordez explicitement l’accès administrateur à cet
   utilisateur en remplaçant l’adresse ci-dessous :

   ```sql
   insert into public.admin_users (user_id)
   select id
   from auth.users
   where email = 'votre-adresse@example.com'
   on conflict (user_id) do nothing;
   ```

   Vérifiez que la requête a ajouté exactement un utilisateur. N'accordez pas
   l'accès administrateur à une adresse non vérifiée.
6. Conservez l'URL du projet et la clé publique `anon`/publishable pour la
   configuration ultérieure du frontend. Ne copiez jamais la clé
   `service_role` dans le site web, l'administration navigateur ou l'application
   Android.

La migration et l'import initial ont été exécutés dans le projet configuré.
Les pages publiques utilisent maintenant la clé publishable pour lire les
projets publiés, compétences, services, profil, expériences et liens sociaux.
Cette clé est publique par conception ; les droits sont imposés par RLS.
L’administration web se trouve sous `/admin/`. Elle vérifie la session Supabase
Auth et l’appartenance à `admin_users` avant de montrer le tableau de bord ou les
formulaires ; la RLS reste l’autorité effective des permissions.

La gestion de couverture des projets peut téléverser une image dans le bucket
`portfolio/projects/`. Les photos et CV du profil peuvent être téléversés sous
`portfolio/profile/`. Le reste des images déjà importées est servi depuis les
fichiers existants du site.

La clé publishable est configurée dans `js/supabase.js`. Ne la remplacez jamais
par une clé `secret` ou `service_role`.

## Notes de conception

- Les projets sont masqués au public tant que `is_published` est `false`.
- Les compétences, services, expériences et liens sociaux ne sont visibles que
  lorsque leur champ `is_visible` est `true`.
- Les catégories publiques doivent être actives.
- Les réglages (`site_settings`) et la liste des administrateurs ne sont pas
  lisibles anonymement.
- `profiles` est lisible publiquement, car ses champs représentent le profil de
  contact affiché sur le portfolio.
- Les niveaux de compétence sont stockés en pourcentage (`0` à `100`).
- Les niveaux absents de la page existante restent `NULL` plutôt que d'inventer
  un pourcentage.
- Les statuts de projet sont initialisés à `unspecified`, car aucun état précis
  n'est indiqué sur la page existante.
- Le second numéro de téléphone est conservé dans `profiles.phone_secondary`.
- Les expériences et réseaux sociaux restent vides : le site ne fournit pas
  d'employeurs/dates vérifiables et les liens sociaux actuels sont des
  placeholders `#`.

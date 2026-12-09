# Portfolio Emmanuel 🎨

Un portfolio web moderne et responsif avec structure multi-pages.

## 📂 Structure du projet

```
.
├── index.html           # Page Accueil
├── apropos.html         # Page À propos
├── projets.html         # Page Projets
├── competences.html     # Page Compétences
├── contact.html         # Page Contact
├── style.css            # Styles CSS réutilisables
├── script.js            # Functions JavaScript réutilisables
└── README.md            # Documentation
```

## 🎯 Pages du site

| Page | Description | URL |
|------|-------------|-----|
| **Accueil** | Présentation et héro avec CTA | `index.html` |
| **Catalogue** | Catalogue de services et prestations numériques | `catalogue.html` |
| **À propos** | Bio et contexte professionnel | `apropos.html` |
| **Projets** | Showcase de 5+ projets | `projets.html` |
| **Compétences** | Barres de compétences animées + skills additionnelles | `competences.html` |
| **Contact** | Formulaire + infos de contact | `contact.html` |

## ✨ Fonctionnalités

- ✅ Structure multi-pages (5 pages indépendantes)
- ✅ Design responsive (mobile, tablet, desktop)
- ✅ Menu mobile avec toggle
- ✅ Navigation cohérente sur toutes les pages
- ✅ Animations CSS fluides
- ✅ Barres de compétences animées
- ✅ Formulaire de contact interactif
- ✅ Icons Font Awesome 6.6
- ✅ Tailwind CSS pour le styling

## 🚀 Pour utiliser

### Option 1 : Live Server (VS Code)
1. Installer l'extension "Live Server"
2. Clic droit sur `index.html` → "Open with Live Server"

### Option 2 : Ouvrir directement
- Double-cliquez sur `index.html`

### Option 3 : Python local server
```powershell
python -m http.server 8000
```
Puis visitez `http://localhost:8000`

## 🎨 Couleurs principales

- Orange primaire: `#ff8c00`
- Fond sombre: `#18181b` (zinc-950)
- Fond contraste: `#1f2937` (zinc-800)
- Blanc: `#ffffff`

## 📱 Technologies utilisées

- HTML5
- CSS3
- JavaScript (Vanilla)
- Tailwind CSS
- Font Awesome 6.6

## Images du portfolio

La page Projets contient actuellement 13 réalisations avec les images locales
référencées dans `projets.html`. Les guides
[images_guide.md](images_guide.md), [images_setup.md](images_setup.md) et
[cards_transformation.md](cards_transformation.md) décrivent une ancienne
version à cinq projets ; leurs noms d'images proposés ne correspondent pas à
l'inventaire actuel.

## 📝 Notes

- Les projets, compétences, services, profil, expériences et liens sociaux sont
  maintenant chargés depuis Supabase avec conservation du HTML historique en
  cas de panne de réseau.
- Les réalisations publiées chargent également leur galerie `project_images` :
  l’image de couverture et les autres rendus sont affichés dans la fiche, avec
  ouverture individuelle en grand format. Les liens de démonstration et GitHub
  restent facultatifs.
- Les images ajoutées depuis l’administration web ou Android sont redimensionnées
  à 1600 px maximum et converties en WebP (qualité 82 %) avant leur téléversement.
  Les icônes de service sont converties en WebP en 64 × 64 px ; les CV PDF et
  les images déjà enregistrées ne sont pas modifiés.
- L'envoi EmailJS n'est pas configuré : les identifiants sont des placeholders.
- Les liens sociaux ne sont affichés que si des URLs visibles ont été ajoutées
  dans Supabase.
- Le lien du CV pointe désormais vers le fichier présent
  `cv/cv_emmanuel_pakou.pdf`.
- L'administration web est disponible dans `admin/` et s'appuie sur Supabase
  Auth et RLS.

## Migration vers le CMS Supabase

La migration Supabase a été appliquée et le contenu initial importé. Voir
[supabase/README.md](supabase/README.md) pour le schéma, la sécurité RLS et
l'utilisation de l'administration. La configuration de publication Netlify
est définie à la racine du dépôt et cible le dossier `website/`.

## 🔧 Customisation

### Ajouter une nouvelle page
1. Créer un nouveau fichier HTML (ex: `services.html`)
2. Copier la structure de navigation depuis une page existante
3. Ajouter le lien dans la navigation de toutes les pages

### Changer les couleurs
1. Modifier `--primary-orange: #ff8c00;` dans `style.css`
2. Mettre à jour les classes Tailwind dans les pages HTML

---

**© 2026 Emmanuel — Amsterdam, Pays-Bas**

# 🎬 Configuration des Images - Guide Complet

## 1️⃣ Où placer les fichiers?

```
Site/
├── images/
│   ├── fond.jpg                      ✅ Déjà existant
│   ├── profil.webp                   ✅ Déjà existant
│   ├── projet-maintenance.jpg        ← À ajouter
│   ├── projet-admin.jpg              ← À ajouter
│   ├── projet-design.jpg             ← À ajouter
│   ├── boutique-informatique.jpg     ← À ajouter
│   └── bulletins-scolaires.jpg       ← À ajouter
├── index.html
├── projets.html
└──... (autres fichiers)
```

---

## 2️⃣ Qu'est-ce que chaque image doit montrer?

### **projet-maintenance.jpg**
- ✅ Catégorie: Maintenance IT
- ✅ Montrer: Ordinateurs, outils de réparation, équipements, infrastructure
- ✅ Exemples:
  - Photo d'un ordinateur en cours de réparation
  - Tournevis et outils techniques
  - Serveurs ou armoires de réseau
  - Câbles réseau WiFi/Ethernet
- ✅ Style: Professionnel, technique
- ✅ Ratio: 16:9 (800x480px minimum)

### **projet-admin.jpg**
- ✅ Catégorie: Administration & Bureautique
- ✅ Montrer: Documents, tableaux, organiser, planifier
- ✅ Exemples:
  - Capture d'écran Word/Excel avec données
  - Bureau organisé avec documents
  - Graphiques et tableaux Excel
  - Feuille de calcul avec données professionnelles
  - Desk avec ordinateur et documents
- ✅ Style: Organisé, professionnel, données
- ✅ Ratio: 16:9 (800x480px minimum)

### **projet-design.jpg**
- ✅ Catégorie: Design Graphique Créatif
- ✅ Montrer: Créativité, designs visuels, branding
- ✅ Exemples:
  - Logo ou identité visuelle conçus
  - Affiches ou flyers graphiques
  - Capture d'écran Photoshop/Illustrator
  - Palette de couleurs et typography
  - Magazine ou brochure design
- ✅ Style: Créatif, coloré, moderne
- ✅ Ratio: 16:9 (800x480px minimum)

### **boutique-informatique.jpg**
- ✅ Catégorie: Boutique & Commerce
- ✅ Montrer: Commerce informatique, stock, magasin
- ✅ Exemples:
  - Entrée ou devanture du magasin
  - Étagères d'équipements informatiques
  - Comptoir avec ordinateurs en exposition
  - Zone de réparation avec établi
  - Clients et ambiance du lieu
- ✅ Style: Commercial, accueillant, professionnel
- ✅ Ratio: 16:9 (800x480px minimum)

### **bulletins-scolaires.jpg**
- ✅ Catégorie: Documents Éducatifs
- ✅ Montrer: Bulletins imprimés, cartes scolaires, documents officiels
- ✅ Exemples:
  - Bulletin de note imprimé avec donnéesréelles
  - Cartes scolaires avec photos
  - Pile de documents imprimés
  - Mockup de bulletins et cartes
  - Imprimante avec documents sortiants
- ✅ Style: Formel, officiel, académique
- ✅ Ratio: 16:9 (800x480px minimum)

---

## 3️⃣ Spécifications techniques

### Dimensions idéales
```
Format: 800 x 480 pixels (ratio 16:9)
- Ces dimensions offrent la meilleure qualité
- Vous pouvez utiliser des images plus grandes (elles seront réduites)
- Minimum: 400 x 240px (bonne qualité)
- Maximum: 2000+ (sera compressé par le navigateur)
```

### Formats d'image
```
Meilleur choix (par priorité):
1. WebP (images/projet-maintenance.webp) 
   - Meilleur compression
   - Support full sur navigateurs modernes
   - Taille: ~50-80KB
   
2. JPEG (images/projet-maintenance.jpg)
   - Compatible universel
   - Bon pour photos
   - Taille: ~80-150KB

3. PNG (images/projet-maintenance.png)
   - Bon pour designs/graphiques
   - Peut être plus lourd
   - Taille: ~150-300KB
```

### Taille des fichiers
```
Recommandation: Moins de 200KB par image
- Objectif: 80-150KB par image
- Total pour 5 images: Moins d'1MB idéalement

Si vos images font plus de 200KB:
→ Compressez-les (voir section compression)
```

---

## 4️⃣ Outils de compression gratuits

### En ligne (gratuit, rapide)
1. **TinyPNG** (https://tinypng.com)
   - Déposez votre image
   - Téléchargez la version compressée
   - Réduit la taille de 50-80%

2. **Compressor.io** (https://compressor.io)
   - Multiple formats supportés
   - Ajustez la qualité
   - Comparaison avant/après

3. **ImageOptim** (Mac gratuit)
   - Installation simple
   - Glissez images
   - Compression maximale

### Desktop (gratuit, sans connexion)
- **GIMP** (tous systèmes): Export → Options JPEG/PNG
- **Paint.net** (Windows): Export avec qualité réduite
- **FileOptimizer** (Windows): Gestion batch

---

## 5️⃣ Étapes pour ajouter une image

### Cas 1: Vous avez une image
```
1. Ouvrir l'image dans GIMP/Paint/Preview
2. Redimensionner à 800x480px (ou proportionnel)
3. Exporter/Enregistrer en JPEG ou PNG
4. Compresser (TinyPNG, ImageOptim, etc.)
5. Placer dans dossier images/ avec le bon nom
6. Rafraîchir le navigateur (Ctrl+F5)
```

### Cas 2: Vous n'avez pas d'image existante
```
Créer une image AI (gratuit):
1. DALL-E (OpenAI) - https://openai.com/dall-e-3
2. Midjourney - https://midjourney.com
3. Stable Diffusion - https://stablediffusion.com
4. Microsoft Designer - https://designer.microsoft.com

Exemples de prompts:
- "Professional computer repair workstation, technical tools"
- "Excel spreadsheet with data, professional office desk"
- "Modern graphic design mockup with Photoshop interface"
- "Computer store interior, electronics display"
- "Printed school report card and student ID"
```

---

## 6️⃣ Vérifier que ça fonctionne

### Test 1 : Images affichées
```
1. Ouvrir http://localhost:8000/projets.html
2. Scroller vers les cartes des projets
3. Vérifier que les images s'affichent (pas d'emoji fallback)
```

### Test 2 : Fallback fonctionne
```
Si vous renommez une image par erreur:
- L'emoji s'affiche automatiquement
- Les filtres continuent de fonctionner
- Les services restent affichés
```

### Test 3 : Performance
```
Ouvrir les DevTools (F12) → Console
1. Pas d'erreurs 404 (images trouvées)
2. Pas de warnings (images valides)
3. Temps de chargement < 2s (images compressées)
```

---

## 7️⃣ Fichiers HTML correspondants

Si vous inspectez le code HTML, voici où chaque image est appelée:

### projets.html - Projets principaux (ligne ~140-220)
```html
<img src="images/projet-maintenance.jpg" alt="Maintenance IT" ...>
<img src="images/projet-admin.jpg" alt="Solutions Administratives" ...>
<img src="images/projet-design.jpg" alt="Design Graphique" ...>
```

### projets.html - Autres réalisations (ligne ~230-280)
```html
<img src="images/boutique-informatique.jpg" alt="Boutique Informatique" ...>
<img src="images/bulletins-scolaires.jpg" alt="Bulletins Scolaires" ...>
```

---

## 8️⃣ Troubleshooting

### Image ne s'affiche pas?

**Vérifier 1: Le fichier existe?**
```
1. Ouvrir dossier images/
2. Vérifier que le fichier est là
3. Vérifier l'extension (.jpg, .png, .webp)
```

**Vérifier 2: Le nom est correct?**
```
Noms exacts nécessaires (sensible à la casse sur Linux/Mac):
- projet-maintenance.jpg (pas maintenance.jpg, pas Maintenance.jpg)
- projet-admin.jpg
- projet-design.jpg
- boutique-informatique.jpg
- bulletins-scolaires.jpg
```

**Vérifier 3: Format valide?**
```
Essayer de:
1. Ouvrir l'image directement en navigateur
2. Vérifier qu'elle s'affiche (pas corrupted)
3. Vérifier la taille en propriétés (> 0 KB)
```

**Vérifier 4: Cache navigateur?**
```
Rafraîchir avec Ctrl+F5 (pas juste F5)
Ou Cmd+Shift+R sur Mac
```

### Image pixelisée?
```
→ Augmentez la résolution de l'image source
→ Utilisez 1200x720px ou plus
```

### Image floue?
```
→ Vérifiez que c'est du 16:9 (pas aplati/étiré)
→ Utilisez outil crop pour corriger le ratio
```

### Page lente?
```
→ Image trop grosse (> 500KB)
→ Compressez-la davantage
→ Taille cible: 80-150KB par image
```

---

## 9️⃣ Questions fréquentes

**Q: Je peux utiliser d'autres noms de fichiers?**
A: Non, les noms sont codés en dur dans le HTML. Utiliser exactement les noms listés.

**Q: Je peux utiliser des formats différents?**
A: Oui! JPG, PNG, WebP tous supportés. Peut mélanger les formats.

**Q: Les emojis s'afficheront si l'image manque?**
A: Oui, c'est normal! Fallback automatique = robustesse 💪

**Q: Je dois redémarrer le serveur?**
A: Non, juste rafraîchir la page (F5, puis Ctrl+F5 au besoin)

**Q: Les images s'afficheront en mode offline?**
A: Oui! Elles sont en local. Travaille avec ou sans internet.

---

## 🔟 Support et exemples en temps réel

Pour voir comment ça va ressembler:
1. Ajoutez une image test à `projet-maintenance.jpg`
2. Rafraîchissez http://localhost:8000/projets.html
3. Voyez l'image dans la première carte en haut!

Besoin d'aide pour une image spécifique?
→ Consultez IMAGES_GUIDE.md (recommandations détaillées)
→ Consultez CARDS_TRANSFORMATION.md (structure des changements)

---

**Bon design! 🎨✨**

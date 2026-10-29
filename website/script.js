/* ========================================
   FONCTION: toggleMobileMenu
   Bascule la visibilité du menu mobile (accessible sur mobile/tablette)
   - Cible l'élément #mobileMenu du DOM
   - Ajoute/retire la classe 'hidden' (classe Tailwind : display: none)
   - Appelée par le bouton hamburger (onclick="toggleMobileMenu()")
   ======================================== */
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}

/* ========================================
   FONCTION: downloadCV
   Placeholder pour télécharger le CV en PDF
   - Affiche actuellement une alerte (placeholder)
   - Dans une vraie version, window.location.href pointerait vers un fichier PDF
   - Appelée par le bouton "Télécharger CV" dans la nav
   ======================================== */
function downloadCV() {
    alert("📄 CV téléchargé ! (Dans une vraie version, le fichier PDF serait ici)");
    // Exemple réel : window.location.href = 'cv-emmanuel.pdf';
    // Exemple avec fetch : fetch('cv.pdf').then(r => r.blob()).then(blob => { ... });
}

/* ========================================
   INITIALISATION EMAILJS
   Configuration pour envoyer les emails
   Remplacez YOUR_SERVICE_ID, YOUR_TEMPLATE_ID et YOUR_PUBLIC_KEY
   Obtenez ces valeurs sur https://www.emailjs.com
   ======================================== */
if (typeof emailjs !== 'undefined') {
    emailjs.init("VOTRE_PUBLIC_KEY"); // À remplacer avec votre PUBLIC KEY EmailJS
}

/* ========================================
   FONCTION: handleSubmit
   Gère la soumission du formulaire de contact avec envoi d'email via EmailJS
   - Empêche l'envoi réel du formulaire (e.preventDefault())
   - Récupère les valeurs des champs (nom, sujet, message)
   - Envoie l'email via EmailJS
   - Affiche le message de succès ou d'erreur
   - Appelée par onsubmit du formulaire contact
   ======================================== */ 
function handleSubmit(e) {
    e.preventDefault();
    
    if (typeof emailjs === 'undefined') {
        alert("Le service d'envoi d'email n'est pas disponible pour le moment.");
        return;
    }

    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    // Récupérer les valeurs du formulaire
    const nom = document.getElementById('messageNom').value;
    const email = document.getElementById('messageEmail').value;
    const sujet = document.getElementById('messageSubject').value;
    const message = document.getElementById('messageContent').value;
    
    // Paramètres pour EmailJS
    const templateParams = {
        to_email: "emmanuelphoenix09@gmail.com", // À remplacer avec votre email
        from_name: nom,
        from_email: email, // Email de l'utilisateur pour répondre
        subject: sujet,
        message: message,
        reply_to: email // Réponse vers l'email de l'utilisateur
    };
    
    // Envoyer l'email via EmailJS
    emailjs.send("VOTRE_SERVICE_ID", "VOTRE_TEMPLATE_ID", templateParams)
        .then(function(response) {
            console.log('Email envoyé avec succès !', response);
            
            // Masquer le formulaire et afficher le message de succès
            form.style.display = 'none';
            if (successMessage) {
                successMessage.classList.remove('hidden');
            }
            
            // Réinitialiser le formulaire
            form.reset();
        }, function(error) {
            console.log('Erreur lors de l\'envoi du message :', error);
            alert('Erreur lors de l\'envoi du message. Veuillez réessayer.');
        });
}

/* ========================================
   EVENT LISTENER: load
   Déclenche l'animation des barres de compétences au chargement
   - Exécuté après q ue la page soit entièrement chargée
   - Appelle animateSkillBars() pour remplir les barres immédiatement
   ======================================== */
window.addEventListener('load', () => {
    animateSkillBars();
});

/* ========================================
   EVENT LISTENER: scroll
   Déclenche l'animation des barres de compétences au défilement
   - Permet de remplir les barres progressivement quand l'utilisateur scroll
   - Evite les animations inutiles hors de la vue
   ======================================== */
window.addEventListener('scroll', () => {
    animateSkillBars();
    
    // Gestion du bouton Retour en haut
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        backToTop.classList.toggle('visible', window.scrollY > 500);
    }
});

/* ========================================
   FONCTION: animateSkillBars
   Anime les barres de compétences (remplissage graduel)
   - Détecte si la section compétences est visible (dans 80% de la fenêtre)
   - Récupère chaque .skill-progress et lui applique sa largeur finale
   - Largeur lue via data-width ou classe Tailwind w-[...%]
   - Transition via CSS (transition: width 1.5s ease)
   ======================================== */
function animateSkillBars() {
    const skillsSection = document.getElementById('competences') || document.querySelector('[class*="skill-"]');
    if (skillsSection) {
        const rect = skillsSection.getBoundingClientRect();
        // Si la section est dans 80% de la fenêtre visible
        if (rect.top < window.innerHeight * 0.8) {
            document.querySelectorAll('.skill-progress').forEach(bar => {
                // Si la barre n'est pas déjà animée (width vide ou 0%)
                if (bar.style.width === '' || bar.style.width === '0%') {
                    // Lire la largeur cible depuis data-width ou classe Tailwind
                    const width = bar.getAttribute('data-width') || bar.className.match(/w-\[[\d.]+%\]/)?.[0];
                    if (width) {
                        bar.style.width = width.replace('w-[', '').replace(']', '');
                    }
                }
            });
        }
    }
}

/* ========================================
   FONCTIONS LIGHTBOX
   Ouvrir et fermer l'image en grand écran
   ======================================== */
function openLightbox(src) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

/* ========================================
   EVENT LISTENER: click (document)
   Ferme le menu mobile quand on clique en dehors de la navigation
   - Cible #mobileMenu et l'élément <nav>
   - Si le clic est en dehors, ajoute 'hidden' pour masquer le menu
   - Améliore l'UX en fermant le menu automatiquement
   ======================================== */
document.addEventListener('click', (e) => {
    const mobileMenu = document.getElementById('mobileMenu');
    const nav = document.querySelector('nav');
    if (mobileMenu && !nav.contains(e.target)) {
        mobileMenu.classList.add('hidden');
    }
});

/* ========================================
   CONSOLE LOG
   Message de succès dans la console du navigateur (DevTools)
   - Style CSS avec couleur orange (#ff8c00), police 16px, gras
   - S'affiche au chargement pour confirmer que le site fonctionne
   - Visible dans Chrome DevTools > Console (F12)
   ======================================== */
console.log('%c✅ Portfolio Emmanuel chargé avec succès !', 'color: #ff8c00; font-size: 16px; font-weight: bold');

/* ========================================
   FONCTION: openProjectsModal
   Ouvre la modale et affiche tous les projets de la catégorie sélectionnée
   - Récupère la catégorie depuis le paramètre (maintenance, administrative, design)
   - Filtre tous les projets ayant le data-category correspondant
   - Affiche la modale avec les projets filtrés
   - Appelée par onclick="openProjectsModal(event, 'categorie')"
   ======================================== */
function openProjectsModal(e, category) {
    e.preventDefault();
    
    const modal = document.getElementById('projectsModal');
    const modalContainer = document.getElementById('modalProjectsContainer');
    const modalTitle = document.getElementById('modalTitle');
    
    // Récupérer tous les projets de cette catégorie
    const projects = document.querySelectorAll(`[data-category="${category}"]`);
    
    // Définir le titre selon la catégorie
    const titles = {
        'maintenance': 'Projets Maintenance & Support IT',
        'administrative': 'Projets Administratifs',
        'design': 'Projets Design Graphique'
    };
    
    modalTitle.textContent = titles[category] || 'Projets';
    
    // Vider le conteneur
    modalContainer.innerHTML = '';
    
    // Remplir avec les projets filtrés
    projects.forEach(project => {
        const projectClone = project.cloneNode(true);
        // Retirer la classe data-category pour éviter le filtrage récursif
        projectClone.removeAttribute('data-category');
        modalContainer.appendChild(projectClone);
    });
    
    // Afficher la modale
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Empêcher le scroll du body
}

/* ========================================
   FONCTION: closeProjectsModal
   Ferme la modale des projets filtrés
   - Masque la modale en retirant la classe 'show'
   - Réactive le scroll du body
   - Appelée par le bouton de fermeture (X) ou en cliquant en dehors
   ======================================== */
function closeProjectsModal() {
    const modal = document.getElementById('projectsModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto'; // Réactiver le scroll
}

/* ========================================
   EVENT LISTENER: click (modal)
   Ferme la modale si on clique sur l'overlay (en dehors du contenu)
   - Vérifie si le clic est sur le modal lui-même (pas sur .modal-content)
   - Améliore l'UX en permettant de fermer par clic ext
   ======================================== */
/* ========================================
   FONCTION: filterProjects
   Filtre les projets par catégorie sur la page projects
   - 'all' affiche tous les projets
   - Masque/affiche les projects selon leur data-category
   - Met à jour les boutons de filtre (classe active)
   ======================================== */
function filterProjects(category) {
    const projects = document.querySelectorAll('.project-card');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const sections = document.querySelectorAll('.project-section');

    sections.forEach(section => {
        const matches = category === 'all' || Array.from(section.querySelectorAll('.project-card')).some(card => card.dataset.category === category);
        section.classList.toggle('is-hidden', !matches);
    });

    projects.forEach(project => {
        const matches = category === 'all' || project.dataset.category === category;
        project.style.display = matches ? 'block' : 'none';
        project.style.animation = matches ? 'fadeIn 0.3s ease' : 'none';
    });

    filterBtns.forEach(btn => {
        const isActive = btn.dataset.filter === category;
        btn.classList.toggle('active', isActive);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterProjects(button.dataset.filter);
        });
    });

    if (filterButtons.length) {
        filterProjects('all');
    }
});




/* ========================================
   NAVIGATION MOBILE BASSE
   Générée automatiquement sur toutes les pages
   ======================================== */
function initMobileBottomNav() {
    if (document.querySelector('.mobile-bottom-nav')) return;

    const items = [
        { href: 'index.html', icon: 'fa-house', label: 'Accueil' },
        { href: 'apropos.html', icon: 'fa-user', label: 'À propos' },
        { href: 'projets.html', icon: 'fa-grid-2', label: 'Projets' },
        { href: 'competences.html', icon: 'fa-chart-simple', label: 'Compétences' },
        { href: 'contact.html', icon: 'fa-paper-plane', label: 'Contact' }
    ];

    const nav = document.createElement('nav');
    nav.className = 'mobile-bottom-nav';
    nav.setAttribute('aria-label', 'Navigation mobile');

    const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    items.forEach(item => {
        const link = document.createElement('a');
        link.href = item.href;
        link.innerHTML = '<i class="fas ' + item.icon + '" aria-hidden="true"></i><span>' + item.label + '</span>';

        if (currentPage === item.href) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }

        nav.appendChild(link);
    });

    document.body.appendChild(nav);
}

document.addEventListener('DOMContentLoaded', initMobileBottomNav);


/* Enregistrement du service worker pour l'installation PWA */
if ("serviceWorker" in navigator && window.isSecureContext) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/sw.js", { scope: "/" })
            .catch((error) => {
                console.error("Impossible d'enregistrer le service worker PWA :", error);
            });
    });
}

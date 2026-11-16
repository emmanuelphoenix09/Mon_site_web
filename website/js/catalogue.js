const categories = [
    {
        id: 'informatique',
        label: 'Informatique',
        description: 'Installation, entretien et assistance pour vos ordinateurs et logiciels.',
        icon: 'fa-solid fa-laptop',
        iconColor: 'green'
    },
    {
        id: 'reseaux',
        label: 'Réseaux informatiques',
        description: 'Installation, configuration et dépannage de réseaux locaux et Wi-Fi.',
        icon: 'fa-solid fa-network-wired',
        iconColor: 'blue'
    },
    {
        id: 'materiel',
        label: 'Matériel informatique',
        description: 'Matériel et accessoires sélectionnés selon votre besoin et la disponibilité.',
        icon: 'fa-solid fa-laptop',
        iconColor: 'blue'
    },
    {
        id: 'impression',
        label: 'Impression et photocopie',
        description: 'Installation et assistance pour vos équipements d’impression.',
        icon: 'fa-solid fa-print',
        iconColor: 'purple'
    },
    {
        id: 'developpement',
        label: 'Développement et solutions numériques',
        description: 'Sites web, applications et logiciels définis selon votre projet.',
        icon: 'fa-solid fa-code',
        iconColor: 'orange'
    },
    {
        id: 'infographie',
        label: 'Infographie et impression',
        description: 'Création de supports visuels adaptés à votre communication.',
        icon: 'fa-regular fa-image',
        iconColor: 'pink'
    }
];

const services = [
    {
        id: 'installation-windows',
        category: 'informatique',
        title: 'Installation de Windows avec les pilotes',
        summary: 'Installation du système et des pilotes nécessaires au fonctionnement de votre ordinateur.',
        price: '25 000 FCFA',
        image: 'images/catalogue-windows.jpg',
        alt: 'Ordinateur portable préparé pour une installation système',
        operations: [
            'Installation de Windows et des pilotes nécessaires.',
            'Configuration initiale et vérification du démarrage.'
        ],
        included: [
            'Installation du système et des pilotes adaptés à l’ordinateur.',
            'Vérification du fonctionnement après installation.'
        ]
    },
    {
        id: 'maintenance-informatique',
        category: 'informatique',
        title: 'Maintenance informatique',
        summary: 'Nettoyage, mises à jour, optimisation et entretien de votre ordinateur.',
        price: 'Dès 5 000 FCFA',
        image: 'images/catalogue-maintenance.jpg',
        alt: 'Technicien travaillant sur un ordinateur portable ouvert',
        operations: [
            'Évaluation de l’état général de l’ordinateur.',
            'Nettoyage logiciel, mises à jour et optimisation selon le diagnostic.'
        ],
        included: [
            'Les opérations d’entretien convenues après vérification de l’appareil.',
            'Les pièces et frais de déplacement éventuels sont facturés séparément.'
        ]
    },
    {
        id: 'diagnostic-depannage',
        category: 'informatique',
        title: 'Diagnostic et dépannage informatique',
        summary: 'Recherche de la cause d’un problème matériel ou logiciel et proposition d’une solution.',
        price: 'Sur devis',
        image: 'images/catalogue-maintenance.jpg',
        alt: 'Diagnostic d’un ordinateur ouvert sur un poste de travail',
        operations: [
            'Recueil des symptômes et vérifications de l’ordinateur.',
            'Identification de la panne et proposition des prochaines étapes.'
        ],
        included: [
            'Un diagnostic adapté au problème signalé.',
            'Toute réparation ou pièce nécessaire est confirmée avant intervention.'
        ]
    },
    {
        id: 'assistance-informatique',
        category: 'informatique',
        title: 'Assistance informatique et support technique',
        summary: 'Aide à l’utilisation, configuration de logiciels et résolution de difficultés courantes.',
        price: 'Sur devis',
        image: 'images/catalogue-support.jpg',
        alt: 'Assistance informatique devant un ordinateur',
        operations: [
            'Analyse de la demande et accompagnement de l’utilisateur.',
            'Configuration ou dépannage selon le besoin convenu.'
        ],
        included: [
            'Une assistance à distance ou sur site selon la demande et les disponibilités.',
            'Le périmètre et le tarif sont confirmés avant intervention.'
        ]
    },
    {
        id: 'installation-reseau',
        category: 'reseaux',
        title: 'Installation de réseaux informatiques',
        summary: 'Mise en place et configuration d’un réseau local selon votre espace et vos usages.',
        price: 'Dès 15 000 FCFA',
        image: 'images/catalogue-network.jpg',
        alt: 'Équipements d’infrastructure réseau',
        operations: [
            'Étude du besoin et repérage des équipements à connecter.',
            'Installation et vérification de la connexion réseau.'
        ],
        included: [
            'Les opérations d’installation convenues selon la configuration du site.',
            'Le matériel, les pièces et le déplacement peuvent être facturés séparément.'
        ]
    },
    {
        id: 'configuration-wifi',
        category: 'reseaux',
        title: 'Configuration de routeurs et points d’accès Wi-Fi',
        summary: 'Configuration des routeurs et points d’accès pour connecter vos appareils.',
        price: 'Sur devis',
        image: 'images/catalogue-network.jpg',
        alt: 'Équipements réseau pour une installation Wi-Fi',
        operations: [
            'Configuration du routeur ou du point d’accès fourni.',
            'Vérification de la connexion avec les appareils concernés.'
        ],
        included: [
            'Configuration adaptée aux équipements et au réseau existants.',
            'Le matériel est chiffré séparément si nécessaire.'
        ]
    },
    {
        id: 'depannage-reseau',
        category: 'reseaux',
        title: 'Dépannage réseau',
        summary: 'Recherche de l’origine des coupures ou difficultés de connexion réseau et Wi-Fi.',
        price: 'Sur devis',
        image: 'images/catalogue-network.jpg',
        alt: 'Infrastructure réseau vérifiée lors d’un dépannage',
        operations: [
            'Vérification de la connexion et des équipements concernés.',
            'Identification de la panne et proposition d’une solution.'
        ],
        included: [
            'Un diagnostic du problème signalé.',
            'Les réparations, pièces et frais de déplacement sont confirmés séparément.'
        ]
    },
    {
        id: 'cablage-maintenance-reseau',
        category: 'reseaux',
        title: 'Câblage et maintenance réseau',
        summary: 'Intervention sur le câblage et l’entretien des équipements réseau existants.',
        price: 'Dès 15 000 FCFA',
        image: 'images/catalogue-network.jpg',
        alt: 'Câblage et équipements d’un réseau informatique',
        operations: [
            'Vérification des connexions et du câblage concerné.',
            'Entretien ou réorganisation selon le besoin convenu.'
        ],
        included: [
            'Les opérations définies après évaluation de l’installation.',
            'Le câblage supplémentaire, les pièces et le déplacement peuvent être facturés séparément.'
        ]
    },
    {
        id: 'vente-materiel-informatique',
        category: 'materiel',
        title: 'Vente de matériel informatique',
        summary: 'Recherche d’ordinateurs et de périphériques selon vos besoins et votre budget.',
        price: 'Sur devis',
        image: 'images/catalogue-hardware.jpg',
        alt: 'Ordinateur portable et matériel informatique',
        operations: [
            'Définition des caractéristiques recherchées.',
            'Proposition de matériel selon la disponibilité et le besoin.'
        ],
        included: [
            'Un échange pour préciser les caractéristiques souhaitées.',
            'Le prix et la disponibilité sont confirmés avant achat.'
        ]
    },
    {
        id: 'vente-equipements-reseau',
        category: 'materiel',
        title: 'Équipements et accessoires réseau',
        summary: 'Routeurs, accessoires et équipements réseau proposés selon votre installation.',
        price: 'Sur devis',
        image: 'images/catalogue-network.jpg',
        alt: 'Matériel destiné à une installation réseau',
        operations: [
            'Identification des équipements compatibles avec votre installation.',
            'Vérification de la disponibilité et établissement du prix.'
        ],
        included: [
            'Une proposition adaptée au besoin exprimé.',
            'Le matériel est fourni selon disponibilité et après validation du devis.'
        ]
    },
    {
        id: 'installation-equipements',
        category: 'materiel',
        title: 'Installation et configuration des équipements',
        summary: 'Installation et réglages de base des équipements informatiques convenus.',
        price: 'Sur devis',
        image: 'images/catalogue-hardware.jpg',
        alt: 'Équipement informatique en cours de configuration',
        operations: [
            'Installation de l’équipement convenu.',
            'Configuration et vérification de son fonctionnement.'
        ],
        included: [
            'Les opérations confirmées dans le devis.',
            'Le matériel ou les accessoires nécessaires sont chiffrés séparément.'
        ]
    },
    {
        id: 'photocopieur',
        category: 'impression',
        title: 'Installation et dépannage de photocopieurs',
        summary: 'Installation, configuration et diagnostic des pannes de photocopieur.',
        price: 'Diagnostic dès 10 000 FCFA',
        image: 'images/catalogue-printing.jpg',
        alt: 'Photocopieur ou imprimante de bureau',
        operations: [
            'Installation ou vérification de la configuration.',
            'Diagnostic de la panne et proposition d’une intervention.'
        ],
        included: [
            'Le diagnostic à partir de 10 000 FCFA.',
            'Les pièces ne sont pas comprises et sont facturées séparément.'
        ]
    },
    {
        id: 'maintenance-imprimante',
        category: 'impression',
        title: 'Maintenance des imprimantes',
        summary: 'Entretien et vérification du fonctionnement de vos imprimantes.',
        price: 'Sur devis',
        image: 'images/catalogue-printing.jpg',
        alt: 'Imprimante de bureau à entretenir',
        operations: [
            'Vérification de l’état et du fonctionnement de l’imprimante.',
            'Entretien adapté au modèle et au problème signalé.'
        ],
        included: [
            'Les opérations d’entretien convenues après vérification.',
            'Consommables, pièces et déplacement peuvent être facturés séparément.'
        ]
    },
    {
        id: 'assistance-impression',
        category: 'impression',
        title: 'Assistance aux équipements d’impression',
        summary: 'Aide à la configuration et à l’utilisation des imprimantes et photocopieurs.',
        price: 'Sur devis',
        image: 'images/catalogue-printing.jpg',
        alt: 'Équipement d’impression utilisé en environnement professionnel',
        operations: [
            'Vérification de la connexion et des réglages d’impression.',
            'Accompagnement pour résoudre le problème rencontré.'
        ],
        included: [
            'Une assistance adaptée à l’équipement concerné.',
            'Les consommables, pièces et déplacements sont chiffrés à part si nécessaire.'
        ]
    },
    {
        id: 'creation-site-web',
        category: 'developpement',
        title: 'Création de sites web',
        summary: 'Conception de sites web adaptés à votre activité et à vos visiteurs.',
        price: 'Dès 75 000 FCFA',
        image: 'images/catalogue-development.jpg',
        alt: 'Écran affichant du code pendant le développement d’un site web',
        operations: [
            'Définition du besoin et de la structure du site.',
            'Conception et vérification de l’affichage sur différents écrans.'
        ],
        included: [
            'Un périmètre de réalisation défini selon le projet.',
            'Le tarif de départ est confirmé après échange sur le contenu et les besoins.'
        ]
    },
    {
        id: 'developpement-application',
        category: 'developpement',
        title: 'Développement d’applications',
        summary: 'Applications conçues autour des fonctionnalités définies avec vous.',
        price: 'Sur devis',
        image: 'images/catalogue-development.jpg',
        alt: 'Poste de travail de développement d’application',
        operations: [
            'Analyse du besoin et des fonctionnalités attendues.',
            'Développement et vérification du périmètre convenu.'
        ],
        included: [
            'Une proposition basée sur les fonctionnalités définies.',
            'Le calendrier et le coût sont précisés dans le devis.'
        ]
    },
    {
        id: 'logiciel-gestion',
        category: 'developpement',
        title: 'Création de logiciels de gestion',
        summary: 'Outils de gestion adaptés aux processus et aux besoins de votre activité.',
        price: 'Sur devis',
        image: 'images/catalogue-development.jpg',
        alt: 'Interface de logiciel en cours de développement',
        operations: [
            'Échange sur les tâches à gérer et les utilisateurs concernés.',
            'Définition et réalisation des fonctions retenues.'
        ],
        included: [
            'Les fonctions convenues dans le devis.',
            'Les besoins particuliers sont évalués avant toute réalisation.'
        ]
    },
    {
        id: 'solutions-personnalisees',
        category: 'developpement',
        title: 'Solutions numériques personnalisées',
        summary: 'Étude de votre besoin pour proposer une solution numérique sur mesure.',
        price: 'Sur devis',
        image: 'images/catalogue-development.jpg',
        alt: 'Outils numériques conçus sur un poste de développement',
        operations: [
            'Analyse du besoin et des contraintes du projet.',
            'Proposition d’une solution et d’un périmètre de réalisation.'
        ],
        included: [
            'Une proposition adaptée au besoin défini ensemble.',
            'Les coûts et livrables sont confirmés dans le devis.'
        ]
    },
    {
        id: 'affiches-flyers',
        category: 'infographie',
        title: 'Création d’affiches et de flyers',
        summary: 'Création de supports visuels pour présenter vos activités ou événements.',
        price: 'Dès 5 000 FCFA',
        image: 'images/catalogue-design.jpg',
        alt: 'Création graphique d’affiches sur ordinateur',
        operations: [
            'Échange sur le format, le contenu et l’objectif du support.',
            'Création du visuel selon les éléments fournis.'
        ],
        included: [
            'La conception graphique du support défini.',
            'Le tarif dépend du format et de la quantité; l’impression est facturée séparément.'
        ]
    },
    {
        id: 'cartes-professionnelles',
        category: 'infographie',
        title: 'Conception de cartes professionnelles',
        summary: 'Mise en page de cartes professionnelles avec les informations fournies.',
        price: 'Dès 5 000 FCFA',
        image: 'images/catalogue-design.jpg',
        alt: 'Supports graphiques professionnels en cours de conception',
        operations: [
            'Mise en page des coordonnées et éléments de marque fournis.',
            'Préparation du visuel selon le format retenu.'
        ],
        included: [
            'La conception graphique de la carte définie.',
            'L’impression et les consommables sont facturés séparément.'
        ]
    },
    {
        id: 'creation-logo',
        category: 'infographie',
        title: 'Création de logos',
        summary: 'Conception d’une identité visuelle selon votre activité et vos indications.',
        price: 'Dès 5 000 FCFA',
        image: 'images/catalogue-design.jpg',
        alt: 'Conception d’un logo et d’éléments d’identité visuelle',
        operations: [
            'Échange sur l’activité, les préférences et l’usage du logo.',
            'Conception graphique selon le périmètre validé.'
        ],
        included: [
            'La création du visuel défini dans le devis.',
            'Le tarif final dépend du besoin et des formats demandés.'
        ]
    },
    {
        id: 'supports-communication',
        category: 'infographie',
        title: 'Supports de communication visuelle',
        summary: 'Création de visuels cohérents pour vos communications numériques ou imprimées.',
        price: 'Dès 5 000 FCFA',
        image: 'images/catalogue-design.jpg',
        alt: 'Composition de supports de communication visuelle',
        operations: [
            'Définition du support, du format et du message.',
            'Création du visuel à partir des informations fournies.'
        ],
        included: [
            'La conception du support convenue.',
            'L’impression, les consommables et quantités supplémentaires sont facturés séparément.'
        ]
    }
];

const serviceGrid = document.getElementById('serviceCategories');
const searchInput = document.getElementById('serviceSearch');
const filterButtons = [...document.querySelectorAll('.catalog-filter')];
const noResults = document.getElementById('serviceNoResults');
const resultCount = document.getElementById('serviceResultCount');
const detailDialog = document.getElementById('serviceDetailsDialog');
const detailCategory = document.getElementById('serviceDetailsCategory');
const detailTitle = document.getElementById('serviceDetailsTitle');
const detailSummary = document.getElementById('serviceDetailsSummary');
const detailOperations = document.getElementById('serviceDetailsOperations');
const detailIncluded = document.getElementById('serviceDetailsIncluded');
const detailPrice = document.getElementById('serviceDetailsPrice');
const detailRequest = document.getElementById('serviceDetailsRequest');

if (
    !serviceGrid || !searchInput || !noResults || !resultCount || !detailDialog
    || !detailCategory || !detailTitle || !detailSummary || !detailOperations
    || !detailIncluded || !detailPrice || !detailRequest || !filterButtons.length
) {
    throw new Error('Le catalogue ne possède pas tous les éléments nécessaires à son initialisation.');
}

const servicesById = new Map(services.map(service => [service.id, service]));
const cardsById = new Map();
const categoriesById = new Map(categories.map(category => [category.id, category]));
const categoryLabels = new Map(categories.map(category => [category.id, category.label]));
let activeCategory = 'all';

function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) {
        element.className = className;
    }
    if (text) {
        element.textContent = text;
    }
    return element;
}

function appendList(list, items) {
    list.replaceChildren(...items.map(item => createElement('li', '', item)));
}

function normalizeSearch(value) {
    return value
        .toLocaleLowerCase('fr')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

function openServiceDetails(service) {
    detailCategory.textContent = categoryLabels.get(service.category);
    detailTitle.textContent = service.title;
    detailSummary.textContent = service.summary;
    detailPrice.textContent = service.price;
    appendList(detailOperations, service.operations);
    appendList(detailIncluded, service.included);
    detailRequest.href = `contact.html?service=${encodeURIComponent(service.title)}`;

    if (typeof detailDialog.showModal === 'function') {
        detailDialog.showModal();
    } else {
        detailDialog.setAttribute('open', '');
    }
}

function createServiceCard(service) {
    const card = createElement('article', 'catalog-card');
    card.dataset.category = service.category;
    card.dataset.search = [
        service.title,
        service.summary,
        ...service.operations,
        ...service.included,
        categoryLabels.get(service.category)
    ].join(' ');
    card.dataset.search = normalizeSearch(card.dataset.search);

    const imageButton = createElement('button', 'catalog-card-image catalog-card-image-button');
    imageButton.type = 'button';
    imageButton.dataset.serviceId = service.id;
    imageButton.setAttribute('data-open-service-details', '');
    imageButton.setAttribute('aria-label', `Voir les détails : ${service.title}`);

    const image = document.createElement('img');
    image.src = service.image;
    image.alt = service.alt;
    image.width = 720;
    image.height = 480;
    image.loading = 'lazy';
    image.decoding = 'async';
    imageButton.append(image);

    const category = categoriesById.get(service.category);
    const icon = createElement('span', `catalog-card-icon ${category.iconColor}`);
    icon.setAttribute('aria-hidden', 'true');
    icon.append(createElement('i', category.icon));
    imageButton.append(icon);

    const body = createElement('div', 'catalog-card-body');
    body.append(createElement('p', 'catalog-card-category', categoryLabels.get(service.category)));

    const title = createElement('h3');
    const titleButton = createElement('button', 'catalog-card-title', service.title);
    titleButton.type = 'button';
    titleButton.dataset.serviceId = service.id;
    titleButton.setAttribute('data-open-service-details', '');
    titleButton.setAttribute('aria-label', `Voir les détails : ${service.title}`);
    title.append(titleButton);
    body.append(title, createElement('p', 'catalog-card-summary', service.summary));

    const actions = createElement('div', 'catalog-card-bottom');
    actions.append(createElement('strong', '', service.price));

    const request = createElement('a', 'catalog-order', 'Demander ce service');
    request.href = `contact.html?service=${encodeURIComponent(service.title)}`;
    request.setAttribute('aria-label', `Demander ce service : ${service.title}`);
    request.append(createElement('i', 'fa-solid fa-arrow-right'));
    request.lastElementChild.setAttribute('aria-hidden', 'true');
    actions.append(request);
    body.append(actions);

    const detailsButton = createElement('button', 'catalog-card-details', 'Voir la fiche détaillée');
    detailsButton.type = 'button';
    detailsButton.dataset.serviceId = service.id;
    detailsButton.setAttribute('data-open-service-details', '');
    body.append(detailsButton);

    card.append(imageButton, body);
    return card;
}

function renderCategories() {
    categories.forEach(category => {
        const categoryServices = services.filter(service => service.category === category.id);
        const section = createElement('section', 'catalog-category');
        section.dataset.categorySection = category.id;
        const heading = createElement('div', 'catalog-category-heading');
        const titleWrap = createElement('div');
        const label = createElement('p', 'catalog-section-label', category.label);
        const title = createElement('h2', '', category.label);
        title.id = `category-${category.id}`;
        const description = createElement('p', 'catalog-category-description', category.description);
        titleWrap.append(label, title, description);
        heading.append(titleWrap, createElement('span', 'catalog-category-count', `${categoryServices.length} prestations`));

        const grid = createElement('div', 'catalog-grid');
        grid.setAttribute('aria-labelledby', title.id);
        categoryServices.forEach(service => {
            const card = createServiceCard(service);
            cardsById.set(service.id, card);
            grid.append(card);
        });
        section.append(heading, grid);
        serviceGrid.append(section);
    });
}

function updateResults() {
    const term = normalizeSearch(searchInput.value.trim());
    let visibleCount = 0;

    categories.forEach(category => {
        const section = serviceGrid.querySelector(`[data-category-section="${category.id}"]`);
        let visibleInSection = 0;

        services.filter(service => service.category === category.id).forEach(service => {
            const card = cardsById.get(service.id);
            const matchesCategory = activeCategory === 'all' || activeCategory === category.id;
            const matchesSearch = !term || card.dataset.search.includes(term);
            card.hidden = !(matchesCategory && matchesSearch);
            if (!card.hidden) {
                visibleInSection += 1;
            }
        });

        section.hidden = visibleInSection === 0;
        visibleCount += visibleInSection;
    });

    noResults.hidden = visibleCount > 0;
    resultCount.textContent = `${visibleCount} prestation${visibleCount === 1 ? '' : 's'} affichée${visibleCount === 1 ? '' : 's'}`;
}

renderCategories();

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        activeCategory = button.dataset.filter;
        filterButtons.forEach(filter => {
            const isActive = filter === button;
            filter.classList.toggle('active', isActive);
            filter.setAttribute('aria-pressed', String(isActive));
        });
        updateResults();
    });
});

searchInput.addEventListener('input', updateResults);

serviceGrid.addEventListener('click', event => {
    const trigger = event.target.closest('[data-open-service-details]');
    if (!trigger) {
        return;
    }

    const service = servicesById.get(trigger.dataset.serviceId);
    if (service) {
        openServiceDetails(service);
    }
});

detailDialog.querySelector('[data-close-service-details]').addEventListener('click', () => {
    if (detailDialog.open) {
        detailDialog.close();
    } else {
        detailDialog.removeAttribute('open');
    }
});

detailDialog.addEventListener('click', event => {
    if (event.target === detailDialog) {
        detailDialog.close();
    }
});

updateResults();

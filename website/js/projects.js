import { fetchSupabaseRows } from './supabase.js';

const PROJECTS_QUERY = {
    select: 'id,title,short_description,description,cover_image_url,project_url,github_url,is_featured,display_order,project_categories(name,slug,display_order),project_images(image_url,alt_text,display_order,is_cover)',
    is_published: 'eq.true',
    order: 'display_order.asc,created_at.desc'
};

function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) {
        element.className = className;
    }
    if (text) {
        element.textContent = text;
    }
    return element;
}

function safeUrl(value) {
    if (!value) {
        return null;
    }

    try {
        const url = new URL(value, document.baseURI);
        return ['http:', 'https:'].includes(url.protocol) ? url.href : null;
    } catch {
        return null;
    }
}

function isPakouAdmin(projectTitle) {
    const normalizedTitle = (projectTitle || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]/gi, '')
        .toLowerCase();

    return normalizedTitle === 'pakouadmin';
}

function createProjectCard(project, categorySlug) {
    const card = makeElement('article', 'project-card group p-4');
    card.dataset.category = categorySlug;

    const gallery = Array.isArray(project.project_images) ? [...project.project_images] : [];
    gallery.sort((a, b) => Number(b.is_cover) - Number(a.is_cover)
        || (a.display_order ?? 0) - (b.display_order ?? 0));
    const coverUrl = safeUrl(project.cover_image_url)
        || safeUrl(gallery.find(image => image.is_cover)?.image_url)
        || safeUrl(gallery[0]?.image_url);

    const uniqueImages = new Map();
    if (coverUrl) uniqueImages.set(coverUrl, { image_url: coverUrl, alt_text: project.title });
    gallery.forEach(image => {
        const url = safeUrl(image.image_url);
        if (url && !uniqueImages.has(url)) uniqueImages.set(url, image);
    });
    const images = [...uniqueImages.values()];

    if (images.length) {
        const mainButton = makeElement('button',
            'block w-full aspect-video bg-zinc-950/40 rounded-xl overflow-hidden mb-3 cursor-pointer');
        mainButton.type = 'button';
        mainButton.setAttribute('aria-label', `Agrandir les images du projet ${project.title}`);
        const mainImage = document.createElement('img');
        mainImage.src = images[0].image_url;
        mainImage.alt = images[0].alt_text || project.title;
        mainImage.loading = 'lazy';
        mainImage.className = 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500';
        mainButton.append(mainImage);
        mainButton.addEventListener('click', () => window.openLightbox(images[0].image_url));
        card.append(mainButton);

        if (images.length > 1) {
            const thumbnails = makeElement('div', 'grid grid-cols-4 gap-2 mb-5');
            images.slice(1).forEach((item, index) => {
                const thumbButton = makeElement('button',
                    'aspect-video overflow-hidden rounded-lg bg-zinc-950/40 border border-white/10');
                thumbButton.type = 'button';
                thumbButton.setAttribute('aria-label', `Afficher l’image ${index + 2} du projet ${project.title}`);
                const thumb = document.createElement('img');
                thumb.src = item.image_url;
                thumb.alt = item.alt_text || `${project.title} — image ${index + 2}`;
                thumb.loading = 'lazy';
                thumb.className = 'w-full h-full object-cover';
                thumbButton.append(thumb);
                thumbButton.addEventListener('click', () => window.openLightbox(item.image_url));
                thumbnails.append(thumbButton);
            });
            card.append(thumbnails);
        }
    }

    const content = makeElement('div');
    if (project.is_featured) {
        content.append(makeElement('p',
            'text-xs uppercase tracking-widest text-orange-300 mb-2', 'Projet en vedette'));
    }
    content.append(makeElement('h3', 'text-xl font-bold mb-2', project.title));

    const description = project.short_description || project.description;
    if (description) {
        content.append(makeElement('p', 'text-zinc-400 text-sm leading-relaxed', description));
    }

    const links = makeElement('div', 'flex flex-wrap gap-4 mt-4');
    const projectLinks = [['project_url', 'Voir le projet']];
    if (!isPakouAdmin(project.title)) projectLinks.push(['github_url', 'Voir le code']);
    projectLinks.forEach(([property, label]) => {
        const href = safeUrl(project[property]);
        if (!href) return;
        const link = makeElement('a',
            'text-sm font-semibold text-orange-300 hover:text-orange-200', label);
        link.href = href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        links.append(link);
    });
    if (links.childElementCount) content.append(links);
    card.append(content);
    return card;
}

function renderProjects(projects) {
    const container = document.getElementById('dynamicProjects');
    const categoriesBySlug = new Map();
    const sections = new Map();

    projects.forEach(project => {
        const category = project.project_categories;
        if (!category?.slug || !category.name) {
            return;
        }

        categoriesBySlug.set(category.slug, category);
        if (!sections.has(category.slug)) {
            const section = makeElement('section', 'project-section mb-24');
            section.dataset.category = category.slug;
            section.append(makeElement(
                'h2',
                'text-3xl font-bold mb-8 border-l-4 border-orange-500 pl-6',
                category.name
            ));
            section.append(makeElement('div', 'grid md:grid-cols-2 lg:grid-cols-3 gap-8'));
            sections.set(category.slug, section);
        }

        sections.get(category.slug).lastElementChild.append(createProjectCard(project, category.slug));
    });

    if (!sections.size) {
        return false;
    }

    const categories = Array.from(categoriesBySlug.values())
        .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0) || a.name.localeCompare(b.name, 'fr'));
    container.replaceChildren(...sections.values());
    return true;
}

async function loadProjects() {
    const status = document.getElementById('projectsLoadStatus');
    const databaseProjects = document.getElementById('dynamicProjects');
    const staticProjects = document.getElementById('staticProjects');
    status.textContent = 'Chargement des projets publiés…';
    status.classList.remove('hidden');

    try {
        const projects = await fetchSupabaseRows('projects', PROJECTS_QUERY);
        if (!projects.length || !renderProjects(projects)) {
            status.textContent = 'Aucun projet publié n’est disponible dans la base. Les projets déjà présents sur le site sont conservés.';
            return;
        }

        staticProjects.classList.add('hidden');
        databaseProjects.classList.remove('hidden');
        status.textContent = 'Les projets publiés sont chargés depuis Supabase.';
    } catch (error) {
        console.error('Impossible de charger les projets depuis Supabase.', error);
        status.textContent = 'La connexion aux projets Supabase a échoué. Les projets déjà présents sur le site restent affichés.';
    }
}

loadProjects();

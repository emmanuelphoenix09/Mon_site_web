import { fetchSupabaseRows } from './supabase.js';

const PROJECTS_QUERY = {
    select: 'id,title,short_description,description,cover_image_url,project_url,github_url,is_featured,display_order,project_categories(name,slug,display_order),project_images(id,image_url,alt_text,display_order,is_cover)',
    is_published: 'eq.true',
    order: 'display_order.asc,created_at.desc'
};

function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined && text !== null) element.textContent = text;
    return element;
}

function safeUrl(value) {
    if (!value) return null;
    try {
        const url = new URL(value, document.baseURI);
        return ['http:', 'https:'].includes(url.protocol) ? url.href : null;
    } catch {
        return null;
    }
}

function openProjectImage(url) {
    if (typeof window.openLightbox === 'function') {
        window.openLightbox(url);
        return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
}

function createImageButton(url, alt, className, label) {
    const button = makeElement('button', className);
    button.type = 'button';
    button.setAttribute('aria-label', label || `Agrandir : ${alt}`);
    const image = document.createElement('img');
    image.src = url;
    image.alt = alt || 'Rendu du projet';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.className = 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500';
    button.append(image);
    button.addEventListener('click', () => openProjectImage(url));
    return button;
}

function createProjectCard(project, categorySlug) {
    const card = makeElement('article', 'project-card group p-4');
    card.dataset.category = categorySlug;

    const gallery = Array.isArray(project.project_images)
        ? [...project.project_images].sort((a, b) =>
            Number(a.display_order || 0) - Number(b.display_order || 0))
        : [];
    const cover = gallery.find(image => image.is_cover) || null;
    const coverUrl = safeUrl(project.cover_image_url) || safeUrl(cover?.image_url);

    if (coverUrl) {
        card.append(createImageButton(
            coverUrl,
            cover?.alt_text || project.title,
            'block w-full aspect-video bg-zinc-950/40 rounded-xl overflow-hidden mb-4 cursor-pointer',
            `Agrandir l’image principale de ${project.title}`
        ));
    }

    const content = makeElement('div');
    if (project.is_featured) {
        content.append(makeElement(
            'p',
            'text-xs uppercase tracking-widest text-orange-300 mb-2',
            'Réalisation mise en avant'
        ));
    }
    content.append(makeElement('h3', 'text-xl font-bold mb-2', project.title));

    const description = project.short_description || project.description;
    if (description) {
        content.append(makeElement('p', 'text-zinc-400 text-sm leading-relaxed', description));
    }

    const additionalImages = gallery.filter(image => {
        const url = safeUrl(image.image_url);
        return url && url !== coverUrl;
    });
    if (additionalImages.length) {
        const galleryTitle = makeElement(
            'p',
            'mt-4 mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500',
            `Autres rendus et vues (${additionalImages.length})`
        );
        const galleryGrid = makeElement(
            'div',
            'grid grid-cols-3 sm:grid-cols-4 gap-2'
        );
        additionalImages.forEach((image, index) => {
            const url = safeUrl(image.image_url);
            if (!url) return;
            galleryGrid.append(createImageButton(
                url,
                image.alt_text || `${project.title} — rendu ${index + 1}`,
                'group aspect-video overflow-hidden rounded-lg border border-white/10 bg-zinc-950/40 cursor-pointer',
                `Afficher le rendu ${index + 1} de ${project.title}`
            ));
        });
        if (galleryGrid.childElementCount) content.append(galleryTitle, galleryGrid);
    }

    const links = makeElement('div', 'flex flex-wrap gap-4 mt-4');
    const projectUrl = safeUrl(project.project_url);
    const githubUrl = safeUrl(project.github_url);
    if (projectUrl) {
        const link = makeElement('a', 'text-sm font-semibold text-orange-300 hover:text-orange-200', 'Voir le projet');
        link.href = projectUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        links.append(link);
    }
    if (githubUrl) {
        const link = makeElement('a', 'text-sm font-semibold text-orange-300 hover:text-orange-200', 'Voir le code');
        link.href = githubUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        links.append(link);
    }
    if (links.childElementCount) content.append(links);

    card.append(content);
    return card;
}

function renderProjects(projects) {
    const container = document.getElementById('dynamicProjects');
    const sections = new Map();

    projects.forEach(project => {
        const category = project.project_categories;
        if (!category?.slug || !category.name) return;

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

    if (!sections.size) return false;
    container.replaceChildren(...sections.values());
    return true;
}

async function loadProjects() {
    const status = document.getElementById('projectsLoadStatus');
    const databaseProjects = document.getElementById('dynamicProjects');
    const staticProjects = document.getElementById('staticProjects');
    if (!status || !databaseProjects || !staticProjects) return;

    status.textContent = 'Chargement des réalisations publiées…';
    status.classList.remove('hidden');

    try {
        const projects = await fetchSupabaseRows('projects', PROJECTS_QUERY);
        if (!projects.length || !renderProjects(projects)) {
            status.textContent = 'Aucune réalisation publiée dans la base. Les réalisations déjà présentes sur le site sont conservées.';
            return;
        }

        staticProjects.classList.add('hidden');
        databaseProjects.classList.remove('hidden');
        status.textContent = 'Les réalisations publiées et leurs galeries sont chargées depuis Supabase.';
    } catch (error) {
        console.error('Impossible de charger les réalisations depuis Supabase.', error);
        status.textContent = 'La connexion aux réalisations Supabase a échoué. Les réalisations déjà présentes sur le site restent affichées.';
    }
}

loadProjects();

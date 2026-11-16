import { fetchSupabaseRows } from './supabase.js';

const PROJECTS_QUERY = {
    select: 'id,title,short_description,description,cover_image_url,project_url,github_url,is_featured,display_order,project_categories(name,slug,display_order)',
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

    const imageUrl = safeUrl(project.cover_image_url);
    if (imageUrl) {
        const imageButton = makeElement(
            'button',
            'block w-full aspect-video bg-zinc-950/40 rounded-xl overflow-hidden mb-5 cursor-pointer'
        );
        imageButton.type = 'button';
        imageButton.setAttribute('aria-label', `Agrandir l’image du projet ${project.title}`);

        const image = document.createElement('img');
        image.src = imageUrl;
        image.alt = project.title;
        image.loading = 'lazy';
        image.className = 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500';
        imageButton.append(image);
        imageButton.addEventListener('click', () => window.openLightbox(imageUrl));
        card.append(imageButton);
    }

    const content = makeElement('div');
    if (project.is_featured) {
        content.append(makeElement(
            'p',
            'text-xs uppercase tracking-widest text-orange-300 mb-2',
            'Projet en vedette'
        ));
    }
    content.append(makeElement('h3', 'text-xl font-bold mb-2', project.title));

    const description = project.short_description || project.description;
    if (description) {
        content.append(makeElement('p', 'text-zinc-400 text-sm leading-relaxed', description));
    }

    const links = makeElement('div', 'flex flex-wrap gap-4 mt-4');
    const projectLinks = [['project_url', 'Voir le projet']];
    if (!isPakouAdmin(project.title)) {
        projectLinks.push(['github_url', 'Voir le code']);
    }

    projectLinks.forEach(([property, label]) => {
        const href = safeUrl(project[property]);
        if (!href) {
            return;
        }

        const link = makeElement('a', 'text-sm font-semibold text-orange-300 hover:text-orange-200', label);
        link.href = href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        links.append(link);
    });
    if (links.childElementCount) {
        content.append(links);
    }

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

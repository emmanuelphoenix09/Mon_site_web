import { fetchSupabaseRows } from './supabase.js';

function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) {
        element.className = className;
    }
    if (text !== null && text !== undefined) {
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

async function loadProfile() {
    const targets = document.querySelectorAll('[data-profile]');
    if (!targets.length) {
        return;
    }

    const [profile] = await fetchSupabaseRows('profiles', {
        select: 'full_name,professional_title,short_description,long_description,location,email,phone,phone_secondary,whatsapp,photo_url,cv_url',
        limit: '1'
    });
    if (!profile) {
        return;
    }

    targets.forEach(target => {
        const field = target.dataset.profile;
        const value = profile[field];
        if (!value) {
            if (field === 'photo_url' && target instanceof HTMLImageElement) {
                target.removeAttribute('src');
                target.classList.add('hidden');
            }
            return;
        }

        if (field === 'photo_url') {
            const url = safeUrl(value);
            if (url && target instanceof HTMLImageElement) {
                target.src = url;
                target.alt = profile.full_name || target.alt;
                target.classList.remove('hidden', 'opacity-0');
                target.classList.add('opacity-100');
            } else if (target instanceof HTMLImageElement) {
                target.removeAttribute('src');
                target.classList.add('hidden');
            }
            return;
        }

        if (field === 'email' && target instanceof HTMLAnchorElement) {
            target.href = `mailto:${value}`;
        } else if (['phone', 'phone_secondary'].includes(field) && target instanceof HTMLAnchorElement) {
            const phone = value.replace(/[^\d+]/g, '');
            target.href = `tel:${phone}`;
        } else if (field === 'whatsapp' && target instanceof HTMLAnchorElement) {
            const phone = value.replace(/\D/g, '');
            target.href = `https://wa.me/${phone}?text=Bonjour%20Emmanuel`;
        }

        target.textContent = value;
    });

    document.querySelectorAll('[data-profile-href]').forEach(target => {
        const value = profile[target.dataset.profileHref];
        const url = safeUrl(value);
        if (url && target instanceof HTMLAnchorElement) {
            target.href = url;
        }
    });

    if (profile.long_description) {
        document.querySelectorAll('[data-profile-extra-description]').forEach(element => {
            element.hidden = true;
        });
    }
}

function renderSkills(skills) {
    const grouped = new Map();
    skills.forEach(skill => {
        const category = skill.skill_categories;
        if (!category?.name) {
            return;
        }
        if (!grouped.has(category.name)) {
            grouped.set(category.name, { order: category.display_order ?? 0, skills: [] });
        }
        grouped.get(category.name).skills.push(skill);
    });

    const sections = Array.from(grouped, ([name, group]) => ({ name, ...group }))
        .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, 'fr'));
    if (!sections.length) {
        return false;
    }

    const container = document.getElementById('dynamicSkills');
    container.replaceChildren(...sections.map(({ name, skills: categorySkills }) => {
        const isAdditional = name.toLocaleLowerCase('fr').includes('autres');
        const section = makeElement(
            'section',
            `mb-16${isAdditional ? ' pt-12 border-t border-white/10' : ''}`
        );
        section.append(makeElement(
            'h3',
            'text-2xl font-bold mb-8 text-orange-400',
            name
        ));

        const list = makeElement(
            isAdditional ? 'div' : 'div',
            isAdditional ? 'grid md:grid-cols-3 gap-8' : 'grid md:grid-cols-2 gap-10'
        );
        categorySkills.forEach(skill => {
            const card = makeElement(
                'article',
                isAdditional
                    ? 'bg-zinc-800/50 rounded-2xl p-6 border border-white/5'
                    : 'bg-zinc-900/50 rounded-2xl p-6 border border-white/10'
            );
            if (skill.level !== null && skill.level !== undefined) {
                const label = makeElement('div', 'flex justify-between mb-3');
                label.append(makeElement('span', '', skill.name));
                label.append(makeElement('span', 'font-mono', `${skill.level}%`));
                const bar = makeElement('div', 'skill-bar');
                const progress = makeElement('div', 'skill-progress');
                progress.style.width = `${skill.level}%`;
                bar.append(progress);
                card.append(label, bar);
            } else {
                card.append(makeElement('h4', 'font-semibold text-lg mb-2', skill.name));
                if (skill.description) {
                    card.append(makeElement('p', 'text-zinc-400 text-sm leading-relaxed', skill.description));
                }
            }

            list.append(card);
        });
        section.append(list);
        return section;
    }));

    return true;
}

async function loadSkills() {
    const container = document.getElementById('dynamicSkills');
    if (!container) {
        return;
    }

    const status = document.getElementById('skillsLoadStatus');
    status.textContent = 'Chargement des compétences visibles…';
    try {
        const skills = await fetchSupabaseRows('skills', {
            select: 'id,name,description,level,display_order,skill_categories(name,display_order)',
            is_visible: 'eq.true',
            order: 'display_order.asc'
        });
        if (!skills.length || !renderSkills(skills)) {
            status.textContent = 'Aucune compétence visible dans la base. Les compétences actuelles de la page sont conservées.';
            return;
        }

        document.getElementById('staticSkills').classList.add('hidden');
        container.classList.remove('hidden');
        status.textContent = 'Les compétences visibles sont chargées depuis Supabase.';
    } catch (error) {
        console.error('Impossible de charger les compétences depuis Supabase.', error);
        status.textContent = 'La connexion aux compétences Supabase a échoué. Les compétences déjà présentes sur le site restent affichées.';
    }
}

const SERVICE_ICONS = {
    'solutions numeriques': 'fas fa-code',
    'administration it': 'fas fa-network-wired',
    'design & communication': 'fas fa-palette'
};

function renderServices(services) {
    const cards = services.map(service => {
        const card = makeElement('article', 'bg-zinc-900/70 border border-white/10 rounded-3xl p-7 shadow-xl');
        const iconUrl = safeUrl(service.icon);
        const icon = makeElement('div', 'text-3xl mb-4 text-orange-400');
        if (iconUrl) {
            const image = document.createElement('img');
            image.src = iconUrl;
            image.alt = '';
            image.loading = 'lazy';
            image.className = 'w-16 h-16 mx-auto object-contain';
            icon.append(image);
        } else {
            const iconClass = SERVICE_ICONS[service.title.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase()]
                || 'fas fa-briefcase';
            icon.append(makeElement('i', iconClass));
        }
        card.append(icon, makeElement('h2', 'text-xl font-bold mb-3', service.title));
        if (service.description) {
            card.append(makeElement('p', 'text-zinc-400', service.description));
        }
        return card;
    });

    if (!cards.length) {
        return false;
    }

    const grid = makeElement('div', 'grid md:grid-cols-3 gap-8 text-center');
    grid.replaceChildren(...cards);
    document.getElementById('dynamicServices').replaceChildren(grid);
    return true;
}

async function loadServices() {
    const container = document.getElementById('dynamicServices');
    if (!container) {
        return;
    }

    const status = document.getElementById('servicesLoadStatus');
    status.textContent = 'Chargement des services visibles…';
    try {
        const services = await fetchSupabaseRows('services', {
            select: 'id,title,description,icon,display_order',
            is_visible: 'eq.true',
            order: 'display_order.asc'
        });
        if (!renderServices(services)) {
            status.textContent = 'Aucun service visible dans la base. Les services actuels du site sont conservés.';
            return;
        }

        document.getElementById('staticServices').classList.add('hidden');
        container.classList.remove('hidden');
        status.textContent = 'Les services visibles sont chargés depuis Supabase.';
    } catch (error) {
        console.error('Impossible de charger les services depuis Supabase.', error);
        status.textContent = 'La connexion aux services Supabase a échoué. Les services déjà présents sur le site restent affichés.';
    }
}

async function loadExperiences() {
    const container = document.getElementById('dynamicExperiences');
    if (!container) {
        return;
    }

    const status = document.getElementById('experiencesLoadStatus');
    try {
        const experiences = await fetchSupabaseRows('experiences', {
            select: 'company,position,location,start_date,end_date,is_current,description',
            is_visible: 'eq.true',
            order: 'display_order.asc'
        });
        if (!experiences.length) {
            status.textContent = 'Aucune expérience détaillée publiée. Le parcours présenté ci-dessous est conservé tel quel.';
            return;
        }

        container.replaceChildren(...experiences.map(experience => {
            const card = makeElement('article', 'bg-zinc-900/40 rounded-2xl p-6 border border-white/10');
            card.append(makeElement('h4', 'text-xl font-bold mb-2', experience.position));
            card.append(makeElement('p', 'text-orange-300 font-semibold', experience.company));
            if (experience.location) {
                card.append(makeElement('p', 'text-sm text-zinc-400 mt-1', experience.location));
            }

            const start = experience.start_date ? new Date(`${experience.start_date}T00:00:00`).toLocaleDateString('fr') : '';
            const end = experience.is_current
                ? 'Aujourd’hui'
                : experience.end_date ? new Date(`${experience.end_date}T00:00:00`).toLocaleDateString('fr') : '';
            if (start || end) {
                card.append(makeElement('p', 'text-sm text-zinc-400 mt-2', [start, end].filter(Boolean).join(' — ')));
            }
            if (experience.description) {
                card.append(makeElement('p', 'text-zinc-300 mt-4', experience.description));
            }
            return card;
        }));
        container.classList.remove('hidden');
        status.textContent = 'Les expériences visibles sont chargées depuis Supabase.';
    } catch (error) {
        console.error('Impossible de charger les expériences depuis Supabase.', error);
        status.textContent = 'Les expériences Supabase ne peuvent pas être chargées ; le contenu actuel de la page reste affiché.';
    }
}

const SOCIAL_ICONS = {
    linkedin: 'fab fa-linkedin',
    instagram: 'fab fa-instagram',
    behance: 'fab fa-behance',
    github: 'fab fa-github',
    facebook: 'fab fa-facebook',
    youtube: 'fab fa-youtube',
    x: 'fab fa-x-twitter'
};

async function loadSocialLinks() {
    const section = document.getElementById('socialLinksSection');
    const container = document.getElementById('socialLinkItems');
    if (!section || !container) {
        return;
    }

    try {
        const links = await fetchSupabaseRows('social_links', {
            select: 'platform,label,url,display_order',
            is_visible: 'eq.true',
            order: 'display_order.asc'
        });
        const cards = links.flatMap(link => {
            let url;
            try {
                url = new URL(link.url);
            } catch {
                console.error(`URL invalide pour le lien social « ${link.platform} ».`);
                return [];
            }
            if (url.protocol !== 'https:') {
                console.error(`URL HTTPS requise pour le lien social « ${link.platform} ».`);
                return [];
            }

            const anchor = makeElement(
                'a',
                'w-12 h-12 bg-zinc-900 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-all duration-300'
            );
            anchor.href = url.href;
            anchor.target = '_blank';
            anchor.rel = 'noopener noreferrer';
            anchor.setAttribute('aria-label', link.label || link.platform);
            const iconClass = SOCIAL_ICONS[link.platform.toLowerCase()] || 'fas fa-link';
            anchor.append(makeElement('i', `${iconClass} text-xl`));
            return [anchor];
        });

        if (!cards.length) {
            section.classList.add('hidden');
            return;
        }

        container.replaceChildren(...cards);
    } catch (error) {
        console.error('Impossible de charger les liens sociaux depuis Supabase.', error);
        section.classList.add('hidden');
    }
}

loadProfile().catch(error => {
    console.error('Impossible de charger le profil depuis Supabase.', error);
});
loadSkills();
loadServices();
loadExperiences();
loadSocialLinks();

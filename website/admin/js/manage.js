import { requireAdmin, showError, signOut, supabase } from './client.js';

const DEFINITIONS = {
    projects: {
        title: 'Projets',
        description: 'Créer, réordonner, mettre en avant et publier les réalisations.',
        order: 'display_order',
        columns: ['title', 'status', 'is_published', 'display_order'],
        fields: [
            { name: 'title', label: 'Titre', required: true },
            { name: 'slug', label: 'Identifiant URL', required: true },
            { name: 'category_id', label: 'Catégorie', type: 'relation', table: 'project_categories', required: true },
            { name: 'short_description', label: 'Description courte', type: 'textarea' },
            { name: 'description', label: 'Description complète', type: 'textarea' },
            { name: 'project_url', label: 'Lien du projet', type: 'url' },
            { name: 'github_url', label: 'Lien GitHub', type: 'url' },
            { name: 'status', label: 'Statut', default: 'unspecified' },
            { name: 'display_order', label: 'Ordre d’affichage', type: 'number', default: 0 },
            { name: 'is_featured', label: 'Mettre en avant', type: 'checkbox', default: false },
            { name: 'is_published', label: 'Publier', type: 'checkbox', default: false },
            { name: 'cover_image_url', label: 'URL de l’image principale', type: 'url' },
            { name: 'cover_image_file', label: 'Téléverser une nouvelle image principale', type: 'file', accept: 'image/avif,image/jpeg,image/png,image/webp' }
        ]
    },
    project_categories: {
        title: 'Catégories de projets',
        description: 'Gérer les catégories visibles sur la page des projets.',
        order: 'display_order',
        columns: ['name', 'slug', 'is_active', 'display_order'],
        fields: [
            { name: 'name', label: 'Nom', required: true },
            { name: 'slug', label: 'Identifiant URL', required: true },
            { name: 'description', label: 'Description', type: 'textarea' },
            { name: 'display_order', label: 'Ordre d’affichage', type: 'number', default: 0 },
            { name: 'is_active', label: 'Visible sur le site', type: 'checkbox', default: true }
        ]
    },
    skills: {
        title: 'Compétences',
        description: 'Les niveaux sont facultatifs ; lorsqu’ils sont renseignés, ils sont exprimés en pourcentage.',
        order: 'display_order',
        columns: ['name', 'level', 'is_visible', 'display_order'],
        fields: [
            { name: 'name', label: 'Nom', required: true },
            { name: 'category_id', label: 'Catégorie', type: 'relation', table: 'skill_categories' },
            { name: 'description', label: 'Description', type: 'textarea' },
            { name: 'level', label: 'Niveau en %', type: 'number', min: 0, max: 100 },
            { name: 'display_order', label: 'Ordre d’affichage', type: 'number', default: 0 },
            { name: 'is_visible', label: 'Visible sur le site', type: 'checkbox', default: true }
        ]
    },
    skill_categories: {
        title: 'Catégories de compétences',
        description: 'Organiser les compétences en groupes.',
        order: 'display_order',
        columns: ['name', 'is_active', 'display_order'],
        fields: [
            { name: 'name', label: 'Nom', required: true },
            { name: 'display_order', label: 'Ordre d’affichage', type: 'number', default: 0 },
            { name: 'is_active', label: 'Visible sur le site', type: 'checkbox', default: true }
        ]
    },
    services: {
        title: 'Services',
        description: 'Gérer les services affichés sur la page d’accueil.',
        order: 'display_order',
        columns: ['title', 'slug', 'is_visible', 'display_order'],
        fields: [
            { name: 'title', label: 'Titre', required: true },
            { name: 'slug', label: 'Identifiant URL', required: true },
            { name: 'description', label: 'Description', type: 'textarea' },
            { name: 'icon', label: 'Icône' },
            { name: 'display_order', label: 'Ordre d’affichage', type: 'number', default: 0 },
            { name: 'is_visible', label: 'Visible sur le site', type: 'checkbox', default: true }
        ]
    },
    experiences: {
        title: 'Expériences',
        description: 'N’ajoute que des employeurs, postes et dates vérifiés.',
        order: 'display_order',
        columns: ['position', 'company', 'is_visible', 'display_order'],
        fields: [
            { name: 'company', label: 'Entreprise', required: true },
            { name: 'position', label: 'Poste', required: true },
            { name: 'location', label: 'Localisation' },
            { name: 'start_date', label: 'Date de début', type: 'date' },
            { name: 'end_date', label: 'Date de fin', type: 'date' },
            { name: 'is_current', label: 'Poste actuel', type: 'checkbox', default: false },
            { name: 'description', label: 'Description', type: 'textarea' },
            { name: 'display_order', label: 'Ordre d’affichage', type: 'number', default: 0 },
            { name: 'is_visible', label: 'Visible sur le site', type: 'checkbox', default: true }
        ]
    },
    profile: {
        title: 'Profil',
        description: 'Coordonnées, présentation, photo et CV du portfolio.',
        order: null,
        columns: ['full_name', 'professional_title', 'location', 'email'],
        fields: [
            { name: 'full_name', label: 'Nom complet', required: true },
            { name: 'professional_title', label: 'Titre professionnel' },
            { name: 'short_description', label: 'Présentation courte', type: 'textarea' },
            { name: 'long_description', label: 'Présentation complète', type: 'textarea' },
            { name: 'location', label: 'Localisation' },
            { name: 'email', label: 'E-mail', type: 'email' },
            { name: 'phone', label: 'Téléphone' },
            { name: 'phone_secondary', label: 'Téléphone secondaire' },
            { name: 'whatsapp', label: 'WhatsApp' },
            { name: 'photo_url', label: 'URL de la photo', type: 'url' },
            { name: 'photo_file', label: 'Téléverser une nouvelle photo', type: 'file', accept: 'image/avif,image/jpeg,image/png,image/webp' },
            { name: 'cv_url', label: 'URL du CV', type: 'url' },
            { name: 'cv_file', label: 'Téléverser un nouveau CV', type: 'file', accept: 'application/pdf' }
        ]
    },
    social_links: {
        title: 'Liens sociaux',
        description: 'Les liens visibles doivent être des URL HTTPS valides.',
        order: 'display_order',
        columns: ['platform', 'label', 'url', 'is_visible'],
        fields: [
            { name: 'platform', label: 'Plateforme', required: true },
            { name: 'label', label: 'Libellé' },
            { name: 'url', label: 'URL HTTPS', type: 'url', required: true },
            { name: 'icon', label: 'Icône' },
            { name: 'display_order', label: 'Ordre d’affichage', type: 'number', default: 0 },
            { name: 'is_visible', label: 'Visible sur le site', type: 'checkbox', default: true }
        ]
    }
};

const type = new URLSearchParams(window.location.search).get('type');
const tableName = type === 'profile' ? 'profiles' : type;
const definition = DEFINITIONS[type];
const errorMessage = document.getElementById('manageError');
const statusMessage = document.getElementById('manageStatus');
const editor = document.getElementById('editor');
const form = document.getElementById('recordForm');
const tableBody = document.getElementById('recordsBody');
let records = [];
let editingRecord = null;
const relationOptions = new Map();

function setStatus(message) {
    statusMessage.textContent = message;
}

function clearError() {
    errorMessage.textContent = '';
    errorMessage.classList.add('hidden');
}

function create(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text !== undefined && text !== null) {
        node.textContent = String(text);
    }
    return node;
}

function formatLabel(value) {
    return value.replaceAll('_', ' ');
}

function readImageAsDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.addEventListener('load', () => {
            if (typeof reader.result !== 'string') {
                reject(new Error('Impossible de lire l’image sélectionnée.'));
                return;
            }
            resolve(reader.result);
        }, { once: true });
        reader.addEventListener('error', () => {
            reject(reader.error || new Error('Impossible de lire l’image sélectionnée.'));
        }, { once: true });
        reader.readAsDataURL(file);
    });
}

function resolvePreviewUrl(value) {
    if (!value) return null;
    const baseUrl = new URL('../', window.location.href);
    return new URL(value, baseUrl).href;
}

function fieldElement(field, value) {
    const wrapper = create('div', field.type === 'textarea' ? 'sm:col-span-2' : '');
    const label = create('label', 'mb-2 block text-sm text-zinc-300', field.label);
    const id = `field-${field.name}`;
    label.htmlFor = id;

    if (field.type === 'relation') {
        const select = create('select', 'admin-input');
        select.id = id;
        select.name = field.name;
        select.required = Boolean(field.required);
        select.append(new Option('— Aucune catégorie —', ''));
        (relationOptions.get(field.table) || []).forEach(option => {
            select.append(new Option(option.name, option.id, false, option.id === value));
        });
        wrapper.append(label, select);
        return wrapper;
    }

    if (field.type === 'checkbox') {
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'size-5 accent-orange-500';
        checkbox.id = id;
        checkbox.name = field.name;
        checkbox.checked = value ?? field.default ?? false;
        const line = create('label', 'flex min-h-11 items-center gap-3 text-sm text-zinc-200');
        line.htmlFor = id;
        line.append(checkbox, create('span', '', field.label));
        return line;
    }

    if (field.type === 'textarea') {
        const textarea = create('textarea', 'admin-input min-h-28');
        textarea.id = id;
        textarea.name = field.name;
        textarea.required = Boolean(field.required);
        textarea.value = value ?? field.default ?? '';
        wrapper.append(label, textarea);
        return wrapper;
    }

    if (field.type === 'file' && field.accept?.startsWith('image/')) {
        const input = document.createElement('input');
        input.className = 'admin-input';
        input.id = id;
        input.name = field.name;
        input.type = 'file';
        input.required = Boolean(field.required);
        input.accept = field.accept;

        const currentUrl = value || null;
        const previewBox = create('div', 'mt-3 rounded-xl border border-white/10 bg-black/20 p-3');
        const previewLabel = create('p', 'mb-2 text-xs font-medium text-zinc-400', currentUrl ? 'Aperçu de l’image actuelle' : 'Aperçu de l’image');
        const preview = document.createElement('img');
        preview.className = 'max-h-56 w-full rounded-lg object-contain bg-white/5';
        preview.alt = 'Aperçu de l’image';
        preview.hidden = !currentUrl;
        if (currentUrl) preview.src = resolvePreviewUrl(currentUrl);

        const empty = create('p', 'py-8 text-center text-sm text-zinc-500', 'Aucune image enregistrée.');
        empty.hidden = Boolean(currentUrl);
        previewBox.append(previewLabel, preview, empty);

        preview.addEventListener('error', () => {
            preview.hidden = true;
            empty.hidden = false;
            empty.textContent = 'Impossible de charger l’aperçu de cette image.';
        });

        input.addEventListener('change', async () => {
            const file = input.files?.[0];
            if (!file) return;
            if (!file.type.startsWith('image/')) {
                showError(errorMessage, new Error('Le fichier sélectionné n’est pas une image.'));
                return;
            }
            try {
                preview.src = await readImageAsDataUrl(file);
                previewLabel.textContent = 'Aperçu de la nouvelle image';
                preview.hidden = false;
                empty.hidden = true;
                empty.textContent = 'Aucune image enregistrée.';
            } catch (error) {
                showError(errorMessage, error);
            }
        });

        wrapper.append(label, input, previewBox);
        return wrapper;
    }

    const input = document.createElement('input');
    input.className = 'admin-input';
    input.id = id;
    input.name = field.name;
    input.type = field.type || 'text';
    input.required = Boolean(field.required);
    input.value = field.type === 'file' ? '' : value ?? field.default ?? '';
    if (field.accept) {
        input.accept = field.accept;
    }
    if (field.min !== undefined) {
        input.min = String(field.min);
        input.max = String(field.max);
    }
    wrapper.append(label, input);
    return wrapper;
}

function renderForm(record = null) {
    editingRecord = record;
    document.getElementById('editorTitle').textContent = record ? 'Modifier le contenu' : 'Ajouter un contenu';
    const fileValueMap = {
        cover_image_file: 'cover_image_url',
        photo_file: 'photo_url',
        cv_file: 'cv_url'
    };
    form.replaceChildren(...definition.fields.map(field => {
        const valueKey = fileValueMap[field.name] || field.name;
        return fieldElement(field, record?.[valueKey]);
    }));

    const actions = create('div', 'sm:col-span-2 flex flex-wrap gap-3 pt-2');
    const save = create('button', 'admin-button admin-button-primary', 'Enregistrer');
    save.type = 'submit';
    const cancel = create('button', 'admin-button', 'Annuler');
    cancel.type = 'button';
    cancel.addEventListener('click', closeForm);
    actions.append(save, cancel);
    form.append(actions);
    editor.classList.remove('hidden');
    editor.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closeForm() {
    editor.classList.add('hidden');
    form.reset();
    editingRecord = null;
}

function renderTable() {
    const head = document.getElementById('recordsHead');
    const row = document.createElement('tr');
    definition.columns.forEach(column => row.append(create('th', '', formatLabel(column))));
    row.append(create('th', '', 'Actions'));
    head.replaceChildren(row);

    tableBody.replaceChildren(...records.map(record => {
        const tableRow = document.createElement('tr');
        definition.columns.forEach(column => {
            let value = record[column];
            if (typeof value === 'boolean') {
                value = value ? 'Oui' : 'Non';
            }
            tableRow.append(create('td', 'max-w-xs truncate', value ?? '—'));
        });

        const actions = create('td', 'whitespace-nowrap');
        const edit = create('button', 'admin-button mr-2', 'Modifier');
        edit.type = 'button';
        edit.addEventListener('click', () => renderForm(record));
        actions.append(edit);
        if (type !== 'profile') {
            const remove = create('button', 'admin-button admin-button-danger', 'Supprimer');
            remove.type = 'button';
            remove.addEventListener('click', () => deleteRecord(record));
            actions.append(remove);
        }
        tableRow.append(actions);
        return tableRow;
    }));

    if (!records.length) {
        const emptyRow = document.createElement('tr');
        emptyRow.append(create('td', 'py-8 text-center text-zinc-400', 'Aucun contenu pour le moment.'));
        tableBody.replaceChildren(emptyRow);
    }
}

async function loadRelationOptions() {
    const requiredTables = new Set(definition.fields.filter(field => field.type === 'relation').map(field => field.table));
    for (const table of requiredTables) {
        const { data, error } = await supabase.from(table).select('id,name').order('display_order');
        if (error) {
            throw error;
        }
        relationOptions.set(table, data);
    }
}

async function refreshRows() {
    clearError();
    setStatus('Chargement…');
    let request = supabase.from(tableName).select('*');
    if (definition.order) {
        request = request.order(definition.order, { ascending: true });
    } else {
        request = request.order('updated_at', { ascending: false });
    }
    const { data, error } = await request;
    if (error) {
        throw error;
    }

    records = data;
    renderTable();
    setStatus(`${records.length} contenu(s).`);
}

function formPayload() {
    const formData = new FormData(form);
    const payload = {};
    definition.fields.forEach(field => {
        if (field.type === 'file') {
            return;
        }
        if (field.type === 'checkbox') {
            payload[field.name] = form.elements[field.name].checked;
            return;
        }
        const rawValue = formData.get(field.name);
        if (rawValue === null || rawValue === '') {
            payload[field.name] = ['number', 'relation'].includes(field.type) ? null : null;
        } else if (field.type === 'number') {
            payload[field.name] = Number(rawValue);
        } else {
            payload[field.name] = rawValue;
        }
    });
    return payload;
}

function safeFileName(name) {
    return name.normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9.-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

async function uploadFile(file, folder) {
    if (!file) {
        return null;
    }
    let upload = file;
    let fileName = safeFileName(file.name);
    let contentType = file.type;

    if (file.type.startsWith('image/')) {
        const bitmap = await createImageBitmap(file);
        const maxSize = 1600;
        const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
        const width = Math.max(1, Math.round(bitmap.width * scale));
        const height = Math.max(1, Math.round(bitmap.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d');
        if (!context) {
            bitmap.close();
            throw new Error('Impossible de préparer l’image pour le site.');
        }
        context.drawImage(bitmap, 0, 0, width, height);
        bitmap.close();

        upload = await new Promise((resolve, reject) => {
            canvas.toBlob(blob => {
                if (!blob || blob.type !== 'image/webp') {
                    reject(new Error('Impossible de convertir l’image en WebP dans ce navigateur.'));
                    return;
                }
                resolve(blob);
            }, 'image/webp', 0.82);
        });
        fileName = `${crypto.randomUUID()}-image.webp`;
        contentType = 'image/webp';
    } else {
        fileName = `${crypto.randomUUID()}-${fileName}`;
    }

    const path = `${folder}/${fileName}`;
    const { error } = await supabase.storage.from('portfolio').upload(path, upload, {
        cacheControl: '31536000',
        contentType,
        upsert: false
    });
    if (error) {
        throw error;
    }
    const { data } = supabase.storage.from('portfolio').getPublicUrl(path);
    return data.publicUrl;
}

async function saveRecord(event) {
    event.preventDefault();
    clearError();
    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true;
    setStatus('Enregistrement…');

    let record;
    try {
        const payload = formPayload();
        if (type === 'experiences' && payload.is_current) {
            payload.end_date = null;
        }

        const fileFields = definition.fields.filter(field => field.type === 'file');
        for (const field of fileFields) {
            const file = form.elements[field.name].files[0];
            if (file) {
                const column = field.name === 'cover_image_file'
                    ? 'cover_image_url'
                    : field.name === 'photo_file' ? 'photo_url' : 'cv_url';
                const folder = column === 'cover_image_url'
                    ? 'projects'
                    : column === 'photo_url' ? 'profile' : 'profile';
                payload[column] = await uploadFile(file, folder);
            }
        }

        if (type === 'profile') {
            if (editingRecord) {
                const { data, error } = await supabase.from(tableName).update(payload).eq('id', editingRecord.id).select().single();
                if (error) {
                    throw error;
                }
                record = data;
            } else {
                const { data, error } = await supabase.from(tableName).insert(payload).select().single();
                if (error) {
                    throw error;
                }
                record = data;
            }
        } else if (editingRecord) {
            const { data, error } = await supabase.from(tableName).update(payload).eq('id', editingRecord.id).select().single();
            if (error) {
                throw error;
            }
            record = data;
        } else {
            const { data, error } = await supabase.from(tableName).insert(payload).select().single();
            if (error) {
                throw error;
            }
            record = data;
        }

        if (type === 'projects' && payload.cover_image_url) {
            const { error: deleteError } = await supabase.from('project_images')
                .delete()
                .eq('project_id', record.id)
                .eq('is_cover', true);
            if (deleteError) {
                throw new Error(`Projet enregistré, mais l’ancienne image principale n’a pas pu être remplacée : ${deleteError.message}`);
            }
            const { error: imageError } = await supabase.from('project_images').insert({
                project_id: record.id,
                image_url: payload.cover_image_url,
                alt_text: record.title,
                display_order: 0,
                is_cover: true
            });
            if (imageError) {
                throw new Error(`Projet enregistré, mais l’image principale n’a pas pu être associée : ${imageError.message}`);
            }
        }

        closeForm();
        await refreshRows();
    } catch (error) {
        showError(errorMessage, error);
        setStatus('L’enregistrement a échoué. Vérifie les champs et les permissions.');
    } finally {
        submit.disabled = false;
    }
}

async function deleteRecord(record) {
    if (!window.confirm(`Supprimer « ${record.title || record.name || record.position || record.full_name || 'ce contenu'} » ?`)) {
        return;
    }

    clearError();
    try {
        const { error } = await supabase.from(tableName).delete().eq('id', record.id);
        if (error) {
            throw error;
        }
        await refreshRows();
    } catch (error) {
        showError(errorMessage, error);
    }
}

document.getElementById('addRecord').addEventListener('click', () => renderForm());
form.addEventListener('submit', saveRecord);
document.getElementById('signOut').addEventListener('click', async () => {
    try {
        await signOut();
    } catch (error) {
        showError(errorMessage, error);
    }
});

if (!definition) {
    document.getElementById('addRecord').disabled = true;
    showError(errorMessage, new Error('Type de contenu non reconnu.'));
} else {
    document.getElementById('addRecord').disabled = true;
    document.getElementById('pageTitle').textContent = definition.title;
    document.getElementById('pageDescription').textContent = definition.description;
    if (type === 'profile') {
        document.getElementById('addRecord').textContent = 'Créer le profil';
    }
    requireAdmin()
        .then(async user => {
            if (!user) {
                return;
            }
            await loadRelationOptions();
            await refreshRows();
            const addRecord = document.getElementById('addRecord');
            addRecord.disabled = type === 'profile' && records.length > 0;
            if (addRecord.disabled) {
                addRecord.textContent = 'Profil déjà créé';
            }
        })
        .catch(error => showError(errorMessage, error));
}

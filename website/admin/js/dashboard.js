import { requireAdmin, showError, signOut, supabase } from './client.js';

const COUNTS = [
    ['projects', 'Projets'],
    ['skills', 'Compétences'],
    ['services', 'Services'],
    ['experiences', 'Expériences']
];

const errorMessage = document.getElementById('dashboardError');

function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
}

async function loadDashboard(user) {
    document.getElementById('adminEmail').textContent = user.email || '';
    const countContainer = document.getElementById('dashboardCounts');
    const results = await Promise.all(COUNTS.map(async ([table, label]) => {
        const { count, error } = await supabase.from(table).select('id', { count: 'exact', head: true });
        if (error) {
            throw error;
        }

        const card = element('article', 'admin-card p-5', '');
        card.append(
            element('p', 'text-sm text-zinc-400', label),
            element('p', 'mt-2 text-3xl font-bold', String(count ?? 0))
        );
        countContainer.append(card);
    }));
    await Promise.all(results);

    const recentTables = [
        ['projects', 'title', 'Projet'],
        ['skills', 'name', 'Compétence'],
        ['services', 'title', 'Service'],
        ['experiences', 'position', 'Expérience'],
        ['profiles', 'full_name', 'Profil']
    ];
    const rows = await Promise.all(recentTables.map(async ([table, labelField, label]) => {
        const { data, error } = await supabase
            .from(table)
            .select(`${labelField},updated_at`)
            .order('updated_at', { ascending: false })
            .limit(5);
        if (error) {
            throw error;
        }
        return data.map(row => ({ ...row, label, title: row[labelField] }));
    }));

    const recentChanges = rows.flat()
        .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
        .slice(0, 10);
    const body = document.getElementById('recentChanges');
    if (!recentChanges.length) {
        body.append(element('tr', '', ''));
        return;
    }
    recentChanges.forEach(change => {
        const row = document.createElement('tr');
        row.append(
            element('td', '', change.title || 'Sans titre'),
            element('td', '', change.label),
            element('td', 'text-sm text-zinc-400', change.updated_at
                ? new Date(change.updated_at).toLocaleString('fr-FR')
                : 'Date inconnue')
        );
        body.append(row);
    });
}

document.getElementById('signOut').addEventListener('click', async () => {
    try {
        await signOut();
    } catch (error) {
        showError(errorMessage, error);
    }
});

requireAdmin()
    .then(user => user && loadDashboard(user))
    .catch(error => showError(errorMessage, error));

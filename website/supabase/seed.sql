-- Import initial public content from the existing static pages.
-- Run only after the initial migration has been applied.

insert into public.project_categories (name, slug, display_order, is_active)
values
    ('Design', 'design', 1, true),
    ('Informatique', 'informatique', 2, true),
    ('Réseaux', 'reseaux', 3, true),
    ('Communication', 'communication', 4, true),
    ('Secrétariat technique', 'chantier', 5, true)
on conflict (slug) do nothing;

insert into public.projects (
    category_id,
    title,
    slug,
    short_description,
    cover_image_url,
    status,
    is_featured,
    is_published,
    display_order
)
select
    categories.id,
    content.title,
    content.slug,
    content.description,
    content.image_url,
    'unspecified',
    false,
    true,
    content.display_order
from (
    values
        ('MAHE Cuisine', 'mahe-cuisine', 'design',
         'Conception de l''affiche publicitaire et du menu d''un service traiteur africain.',
         'images/nouriture.webp', 1),
        ('Logo Dépôt de Boisson', 'logo-depot-de-boisson', 'design',
         'Identité visuelle minimaliste pour un distributeur agréé de SOBRAGA.',
         'images/dépôt.webp', 2),
        ('Invitation de Mariage', 'invitation-de-mariage', 'communication',
         'Design élégant d''un billet d''invitation pour cérémonie de mariage.',
         'images/invitation.webp', 3),
        ('Affiche Formation Bureautique', 'affiche-formation-bureautique', 'communication',
         'Support visuel de communication pour une formation en informatique.',
         'images/formation.webp', 4),
        ('Création Mascotte PhoeniArt', 'creation-mascotte-phoeniart', 'design',
         'Character design coloré et chaleureux pour une marque de boissons.',
         'images/masquotte.png', 5),
        ('TaxiPay - Branding', 'taxipay-branding', 'communication',
         'Conception d''identité visuelle et supports de communication pour une formation de chauffeurs.',
         'images/1 (27).webp', 6),
        ('App Mobile & Windows', 'app-mobile-windows', 'informatique',
         'Développement d''une solution numérique pour gestion mobile et bureau.',
         'images/1 (15).webp', 7),
        ('Installation de réseau', 'installation-reseau', 'reseaux',
         'Mise en place d''infrastructures réseau pour une meilleure performance et sécurité.',
         'images/1 (22).webp', 8),
        ('TaxiPay - Mockup Identité', 'taxipay-mockup-identite', 'informatique',
         'Présentation visuelle complète de l''identité et des équipements de TaxiPay.',
         'images/1 (23).webp', 9),
        ('Formation TaxiPay - Affiche Alternative', 'formation-taxipay-affiche-alternative', 'communication',
         'Variante de campagne visuelle pour une formation à l''usage de la solution.',
         'images/1 (24).webp', 10),
        ('Coordination Technique Maçonnerie', 'coordination-technique-maconnerie', 'chantier',
         'Suivi technique et administratif des travaux de maçonnerie et finitions.',
         'images/1 (31).webp', 11),
        ('Suivi du Montage des parpaings', 'suivi-montage-parpaings', 'chantier',
         'Gestion des interventions et coordination des équipes de maçonnerie.',
         'images/1 (29).webp', 12),
        ('Suivi Coulage Béton', 'suivi-coulage-beton', 'chantier',
         'Gestion des plannings, matériel et équipes pendant les opérations béton.',
         'images/1 (24).webp', 13)
) as content(title, slug, category_slug, description, image_url, display_order)
join public.project_categories as categories
    on categories.slug = content.category_slug
on conflict (slug) do nothing;

insert into public.project_images (
    project_id,
    image_url,
    alt_text,
    display_order,
    is_cover
)
select
    projects.id,
    content.image_url,
    content.alt_text,
    1,
    true
from (
    values
        ('mahe-cuisine', 'images/nouriture.webp', 'Design Culinaire'),
        ('logo-depot-de-boisson', 'images/dépôt.webp', 'Logo Design'),
        ('invitation-de-mariage', 'images/invitation.webp', 'Invitation Mariage'),
        ('affiche-formation-bureautique', 'images/formation.webp', 'Formation Bureautique'),
        ('creation-mascotte-phoeniart', 'images/masquotte.png', 'Mascotte Canard'),
        ('taxipay-branding', 'images/1 (27).webp', 'Cabinet de formation'),
        ('app-mobile-windows', 'images/1 (15).webp', 'Projet Informatique'),
        ('installation-reseau', 'images/1 (22).webp', 'Mise en réseau'),
        ('taxipay-mockup-identite', 'images/1 (23).webp', 'TaxiPay Mockup'),
        ('formation-taxipay-affiche-alternative', 'images/1 (24).webp', 'TaxiPay Formation Alternative'),
        ('coordination-technique-maconnerie', 'images/1 (31).webp', 'Travaux Maçonnerie'),
        ('suivi-montage-parpaings', 'images/1 (29).webp', 'Suivi Travaux Électricité'),
        ('suivi-coulage-beton', 'images/1 (24).webp', 'Préparation Béton')
) as content(project_slug, image_url, alt_text)
join public.projects
    on projects.slug = content.project_slug
on conflict (project_id, image_url) do nothing;

insert into public.skill_categories (name, display_order, is_active)
select content.name, content.display_order, true
from (
    values
        ('Design & Création', 1),
        ('Bureautique & Outils', 2),
        ('Autres compétences', 3)
) as content(name, display_order)
where not exists (
    select 1
    from public.skill_categories
    where skill_categories.name = content.name
);

insert into public.skills (
    category_id,
    name,
    description,
    level,
    display_order,
    is_visible
)
select
    categories.id,
    content.name,
    content.description,
    content.level,
    content.display_order,
    true
from (
    values
        ('Photoshop', 'Design & Création', null::text, 95::smallint, 1),
        ('Illustrator', 'Design & Création', null::text, 95::smallint, 2),
        ('Premiere Pro', 'Design & Création', null::text, 50::smallint, 3),
        ('Blender', 'Design & Création', null::text, 45::smallint, 4),
        ('Maintenance & Support IT', 'Design & Création', null::text, 85::smallint, 5),
        ('Word', 'Bureautique & Outils', null::text, 100::smallint, 1),
        ('Excel', 'Bureautique & Outils', null::text, 95::smallint, 2),
        ('PowerPoint', 'Bureautique & Outils', null::text, 90::smallint, 3),
        ('Python', 'Bureautique & Outils', null::text, 50::smallint, 4),
        ('HTML / CSS / Tailwind', 'Bureautique & Outils', null::text, 95::smallint, 5),
        ('JavaScript / TypeScript', 'Bureautique & Outils', null::text, 85::smallint, 6),
        ('Maintenance Informatique', 'Autres compétences', 'Réparation Ordinateurs, Imprimantes, Sécurité WiFi', null::smallint, 1),
        ('Administration', 'Autres compétences', 'Documentation, Reporting, Gestion', null::smallint, 2),
        ('Gestion d''équipe', 'Autres compétences', 'Collaboration, Leadership, Coordination', null::smallint, 3),
        ('Travail Sous Pression', 'Autres compétences', 'Résilience, Adaptabilité, Performance', null::smallint, 4),
        ('Design Créatif', 'Autres compétences', 'Photoshop, Illustrator, UX/UI', null::smallint, 5),
        ('Langues', 'Autres compétences', 'Français (Natif), Anglais (Académique)', null::smallint, 6)
) as content(name, category_name, description, level, display_order)
join public.skill_categories as categories
    on categories.name = content.category_name
where not exists (
    select 1
    from public.skills
    where skills.category_id = categories.id
      and skills.name = content.name
);

insert into public.services (title, slug, description, display_order, is_visible)
values
    ('Solutions numériques', 'solutions-numeriques',
     'Conception d''applications, outils internes et interfaces orientées utilisateur.', 1, true),
    ('Administration IT', 'administration-it',
     'Installation, maintenance, assistance technique et gestion des infrastructures.', 2, true),
    ('Design & communication', 'design-communication',
     'Identité visuelle, supports digitaux, branding et visuels marketing.', 3, true)
on conflict (slug) do nothing;

insert into public.profiles (
    full_name,
    professional_title,
    short_description,
    long_description,
    location,
    email,
    phone,
    phone_secondary,
    whatsapp,
    photo_url,
    cv_url
)
select
    'Emmanuel Pakou Mboumba',
    'Informaticien · Administrateur IT · Designer',
    'Je conçois des solutions informatiques, des applications et des supports numériques pour les entreprises et organisations.',
    $profile$
Passionné par les technologies et la communication visuelle, je mets mes compétences en informatique, administration IT, design et gestion de projet au service des organisations qui ont besoin de solutions utiles, modernes et fiables.

Mon parcours me place à la croisée de trois expertises : le développement de solutions numériques, l'administration et la maintenance des infrastructures informatiques, ainsi que la création d'identités visuelles et de supports de communication. Cela me permet de concevoir des projets cohérents, du premier besoin à la mise en œuvre concrète.
$profile$,
    'Libreville',
    'emmanuelphoenix09@gmail.com',
    '+241 76 54 29 25',
    '+241 60 34 07 55',
    '+241 76 54 29 25',
    'images/profil.webp',
    'cv/cv_emmanuel_pakou.pdf'
where not exists (select 1 from public.profiles);

-- No experience rows are created: the existing page describes a career path
-- but does not provide verified employers, job titles, or dates.
-- No social links are created: the current social anchors use href="#".

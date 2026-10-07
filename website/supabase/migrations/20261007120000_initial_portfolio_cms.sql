begin;

create table public.admin_users (
    user_id uuid primary key references auth.users (id) on delete cascade,
    created_at timestamptz not null default now()
);

create table public.profiles (
    id uuid primary key default gen_random_uuid(),
    full_name text not null,
    professional_title text,
    short_description text,
    long_description text,
    location text,
    email text,
    phone text,
    phone_secondary text,
    whatsapp text,
    photo_url text,
    cv_url text,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create unique index profiles_singleton_idx on public.profiles ((true));

create table public.project_categories (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    slug text not null unique,
    description text,
    display_order integer not null default 0,
    is_active boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table public.projects (
    id uuid primary key default gen_random_uuid(),
    category_id uuid references public.project_categories (id) on delete set null,
    title text not null,
    slug text not null unique,
    short_description text,
    description text,
    cover_image_url text,
    project_url text,
    github_url text,
    status text not null default 'unspecified',
    is_featured boolean not null default false,
    is_published boolean not null default false,
    display_order integer not null default 0,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table public.project_images (
    id uuid primary key default gen_random_uuid(),
    project_id uuid not null references public.projects (id) on delete cascade,
    image_url text not null,
    thumbnail_url text,
    alt_text text,
    display_order integer not null default 0,
    is_cover boolean not null default false,
    created_at timestamptz not null default now(),
    unique (project_id, image_url)
);

create table public.technologies (
    id uuid primary key default gen_random_uuid(),
    name text not null unique,
    slug text not null unique,
    icon_url text,
    created_at timestamptz not null default now()
);

create table public.project_technologies (
    project_id uuid not null references public.projects (id) on delete cascade,
    technology_id uuid not null references public.technologies (id) on delete cascade,
    primary key (project_id, technology_id)
);

create table public.skill_categories (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    display_order integer not null default 0,
    is_active boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table public.skills (
    id uuid primary key default gen_random_uuid(),
    category_id uuid references public.skill_categories (id) on delete set null,
    name text not null,
    description text,
    level smallint check (level between 0 and 100),
    display_order integer not null default 0,
    is_visible boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table public.services (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    slug text not null unique,
    description text,
    icon text,
    display_order integer not null default 0,
    is_visible boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table public.experiences (
    id uuid primary key default gen_random_uuid(),
    company text not null,
    position text not null,
    location text,
    start_date date,
    end_date date,
    is_current boolean not null default false,
    description text,
    display_order integer not null default 0,
    is_visible boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    constraint experiences_date_range check (
        start_date is null or end_date is null or end_date >= start_date
    )
);

create table public.social_links (
    id uuid primary key default gen_random_uuid(),
    platform text not null,
    label text,
    url text not null,
    icon text,
    display_order integer not null default 0,
    is_visible boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table public.site_settings (
    id uuid primary key default gen_random_uuid(),
    setting_key text not null unique,
    setting_value jsonb not null default '{}'::jsonb,
    updated_at timestamptz not null default now()
);

create index projects_public_order_idx
    on public.projects (display_order, created_at desc)
    where is_published;
create index projects_category_id_idx on public.projects (category_id);
create index project_images_project_order_idx
    on public.project_images (project_id, display_order);
create unique index project_images_one_cover_per_project_idx
    on public.project_images (project_id)
    where is_cover;
create index project_technologies_technology_id_idx
    on public.project_technologies (technology_id);
create index skills_category_order_idx on public.skills (category_id, display_order);
create index services_visible_order_idx
    on public.services (display_order)
    where is_visible;
create index experiences_visible_order_idx
    on public.experiences (display_order)
    where is_visible;
create index social_links_visible_order_idx
    on public.social_links (display_order)
    where is_visible;

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

create trigger profiles_set_updated_at
    before update on public.profiles
    for each row execute function public.set_updated_at();
create trigger project_categories_set_updated_at
    before update on public.project_categories
    for each row execute function public.set_updated_at();
create trigger projects_set_updated_at
    before update on public.projects
    for each row execute function public.set_updated_at();
create trigger skill_categories_set_updated_at
    before update on public.skill_categories
    for each row execute function public.set_updated_at();
create trigger skills_set_updated_at
    before update on public.skills
    for each row execute function public.set_updated_at();
create trigger services_set_updated_at
    before update on public.services
    for each row execute function public.set_updated_at();
create trigger experiences_set_updated_at
    before update on public.experiences
    for each row execute function public.set_updated_at();
create trigger social_links_set_updated_at
    before update on public.social_links
    for each row execute function public.set_updated_at();
create trigger site_settings_set_updated_at
    before update on public.site_settings
    for each row execute function public.set_updated_at();

create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
    select exists (
        select 1
        from public.admin_users
        where user_id = (select auth.uid())
    );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

alter table public.admin_users enable row level security;
alter table public.profiles enable row level security;
alter table public.project_categories enable row level security;
alter table public.projects enable row level security;
alter table public.project_images enable row level security;
alter table public.technologies enable row level security;
alter table public.project_technologies enable row level security;
alter table public.skill_categories enable row level security;
alter table public.skills enable row level security;
alter table public.services enable row level security;
alter table public.experiences enable row level security;
alter table public.social_links enable row level security;
alter table public.site_settings enable row level security;

create policy admin_users_read_self
    on public.admin_users for select to authenticated
    using (user_id = (select auth.uid()));

create policy profiles_public_read
    on public.profiles for select to anon, authenticated
    using (true);
create policy profiles_admin_manage
    on public.profiles for all to authenticated
    using ((select public.is_admin()))
    with check ((select public.is_admin()));

create policy project_categories_public_read
    on public.project_categories for select to anon, authenticated
    using (is_active);
create policy project_categories_admin_manage
    on public.project_categories for all to authenticated
    using ((select public.is_admin()))
    with check ((select public.is_admin()));

create policy projects_public_read
    on public.projects for select to anon, authenticated
    using (is_published);
create policy projects_admin_manage
    on public.projects for all to authenticated
    using ((select public.is_admin()))
    with check ((select public.is_admin()));

create policy project_images_public_read
    on public.project_images for select to anon, authenticated
    using (
        exists (
            select 1
            from public.projects
            where projects.id = project_images.project_id
              and projects.is_published
        )
    );
create policy project_images_admin_manage
    on public.project_images for all to authenticated
    using ((select public.is_admin()))
    with check ((select public.is_admin()));

create policy technologies_public_read
    on public.technologies for select to anon, authenticated
    using (
        exists (
            select 1
            from public.project_technologies
            join public.projects on projects.id = project_technologies.project_id
            where project_technologies.technology_id = technologies.id
              and projects.is_published
        )
    );
create policy technologies_admin_manage
    on public.technologies for all to authenticated
    using ((select public.is_admin()))
    with check ((select public.is_admin()));

create policy project_technologies_public_read
    on public.project_technologies for select to anon, authenticated
    using (
        exists (
            select 1
            from public.projects
            where projects.id = project_technologies.project_id
              and projects.is_published
        )
    );
create policy project_technologies_admin_manage
    on public.project_technologies for all to authenticated
    using ((select public.is_admin()))
    with check ((select public.is_admin()));

create policy skill_categories_public_read
    on public.skill_categories for select to anon, authenticated
    using (is_active);
create policy skill_categories_admin_manage
    on public.skill_categories for all to authenticated
    using ((select public.is_admin()))
    with check ((select public.is_admin()));

create policy skills_public_read
    on public.skills for select to anon, authenticated
    using (is_visible);
create policy skills_admin_manage
    on public.skills for all to authenticated
    using ((select public.is_admin()))
    with check ((select public.is_admin()));

create policy services_public_read
    on public.services for select to anon, authenticated
    using (is_visible);
create policy services_admin_manage
    on public.services for all to authenticated
    using ((select public.is_admin()))
    with check ((select public.is_admin()));

create policy experiences_public_read
    on public.experiences for select to anon, authenticated
    using (is_visible);
create policy experiences_admin_manage
    on public.experiences for all to authenticated
    using ((select public.is_admin()))
    with check ((select public.is_admin()));

create policy social_links_public_read
    on public.social_links for select to anon, authenticated
    using (is_visible);
create policy social_links_admin_manage
    on public.social_links for all to authenticated
    using ((select public.is_admin()))
    with check ((select public.is_admin()));

create policy site_settings_admin_manage
    on public.site_settings for all to authenticated
    using ((select public.is_admin()))
    with check ((select public.is_admin()));

grant usage on schema public to anon, authenticated;
grant select on
    public.profiles,
    public.project_categories,
    public.projects,
    public.project_images,
    public.technologies,
    public.project_technologies,
    public.skill_categories,
    public.skills,
    public.services,
    public.experiences,
    public.social_links
to anon, authenticated;
grant insert, update, delete on
    public.profiles,
    public.project_categories,
    public.projects,
    public.project_images,
    public.technologies,
    public.project_technologies,
    public.skill_categories,
    public.skills,
    public.services,
    public.experiences,
    public.social_links,
    public.site_settings
to authenticated;
grant select on public.site_settings to authenticated;
grant select on public.admin_users to authenticated;

insert into storage.buckets (
    id,
    name,
    public,
    file_size_limit,
    allowed_mime_types
)
values (
    'portfolio',
    'portfolio',
    true,
    10485760,
    array[
        'image/avif',
        'image/jpeg',
        'image/png',
        'image/webp',
        'application/pdf'
    ]
)
on conflict (id) do nothing;

create policy portfolio_assets_public_read
    on storage.objects for select to anon, authenticated
    using (bucket_id = 'portfolio');
create policy portfolio_assets_admin_upload
    on storage.objects for insert to authenticated
    with check (
        bucket_id = 'portfolio'
        and (select public.is_admin())
        and (storage.foldername(name))[1] in ('profile', 'projects', 'services')
    );
create policy portfolio_assets_admin_update
    on storage.objects for update to authenticated
    using (
        bucket_id = 'portfolio'
        and (select public.is_admin())
        and (storage.foldername(name))[1] in ('profile', 'projects', 'services')
    )
    with check (
        bucket_id = 'portfolio'
        and (select public.is_admin())
        and (storage.foldername(name))[1] in ('profile', 'projects', 'services')
    );
create policy portfolio_assets_admin_delete
    on storage.objects for delete to authenticated
    using (
        bucket_id = 'portfolio'
        and (select public.is_admin())
        and (storage.foldername(name))[1] in ('profile', 'projects', 'services')
    );

commit;

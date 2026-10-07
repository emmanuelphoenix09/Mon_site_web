import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '../../js/supabase.js';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: {
        autoRefreshToken: true,
        detectSessionInUrl: true,
        persistSession: true
    }
});

export async function requireAdmin() {
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) {
        throw sessionError;
    }
    if (!session) {
        window.location.replace('login.html');
        return null;
    }

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
        await supabase.auth.signOut();
        window.location.replace('login.html');
        return null;
    }

    const { data: admin, error: adminError } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', user.id)
        .maybeSingle();
    if (adminError) {
        throw adminError;
    }
    if (!admin) {
        await supabase.auth.signOut();
        window.location.replace('login.html?unauthorized=1');
        return null;
    }

    return user;
}

export function showError(target, error) {
    console.error(error);
    target.textContent = error.message || 'Une erreur inattendue est survenue.';
    target.classList.remove('hidden');
}

export async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) {
        throw error;
    }
    window.location.replace('login.html');
}

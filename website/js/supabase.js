export const SUPABASE_URL = 'https://lfwggyheqeymiqtgfqir.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_rzDatOM8juOHuCB39eb0WQ_FhkSoz-D';

export async function fetchSupabaseRows(table, query) {
    const url = new URL(`/rest/v1/${table}`, SUPABASE_URL);
    url.search = new URLSearchParams(query).toString();

    const response = await fetch(url, {
        cache: 'no-store',
        headers: {
            'Cache-Control': 'no-cache',
            apikey: SUPABASE_PUBLISHABLE_KEY,
            Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`
        }
    });

    if (!response.ok) {
        const details = await response.text();
        throw new Error(`Supabase a répondu ${response.status}: ${details}`);
    }

    return response.json();
}

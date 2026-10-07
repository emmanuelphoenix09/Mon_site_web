import { supabase, showError } from './client.js';

const form = document.getElementById('loginForm');
const errorMessage = document.getElementById('loginError');
const submitButton = form.querySelector('button[type="submit"]');

if (new URLSearchParams(window.location.search).has('unauthorized')) {
    errorMessage.textContent = 'Ce compte ne possède pas les droits administrateur.';
}

form.addEventListener('submit', async event => {
    event.preventDefault();
    errorMessage.classList.add('hidden');
    submitButton.disabled = true;
    submitButton.textContent = 'Connexion…';

    try {
        const formData = new FormData(form);
        const { error } = await supabase.auth.signInWithPassword({
            email: formData.get('email'),
            password: formData.get('password')
        });
        if (error) {
            showError(errorMessage, error);
            submitButton.disabled = false;
            submitButton.textContent = 'Se connecter';
            return;
        }

        window.location.replace('index.html');
    } catch (error) {
        showError(errorMessage, error);
        submitButton.disabled = false;
        submitButton.textContent = 'Se connecter';
    }
});

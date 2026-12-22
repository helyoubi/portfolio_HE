// Delegation keeps the button working after a language switch re-renders the section.
document.addEventListener('click', async (event) => {
    const button = event.target.closest?.('[data-copy-email]');
    if (!button) return;
    const isEnglish = document.documentElement.lang === 'en';
    const status = button.closest('.contact').querySelector('.contact-status');
    try {
        await navigator.clipboard.writeText(button.dataset.copyEmail);
        status.textContent = isEnglish ? 'Address copied.' : 'Adresse copiée.';
    } catch {
        status.textContent = isEnglish
            ? 'Could not copy. Select the address above.'
            : 'Copie impossible. Sélectionnez l’adresse ci-dessus.';
    }
});

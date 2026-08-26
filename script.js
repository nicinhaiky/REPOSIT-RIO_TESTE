// Alternar Tema (Modo Escuro / Claro)
const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        document.body.removeAttribute('data-theme');
        themeToggleBtn.textContent = '🌙 Modo Escuro';
    } else {
        document.body.setAttribute('data-theme', 'dark');
        themeToggleBtn.textContent = '☀️ Modo Claro';
    }
});

// Manipulação do Formulário de Newsletter
const newsletterForm = document.getElementById('newsletter-form');
const emailInput = document.getElementById('email-input');
const formMessage = document.getElementById('form-message');

newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Impede o recarregamento da página
    
    const email = emailInput.value;
    
    if (email) {
        formMessage.textContent = 'Inscrição realizada com sucesso!';
        formMessage.style.color = 'var(--primary-color)';
        emailInput.value = '';
    }
});

// Interação nos botões "Ler mais"
const readButtons = document.querySelectorAll('.btn-read');

readButtons.forEach((button) => {
    button.addEventListener('click', () => {
        alert('Redirecionando para a matéria completa...');
    });
});
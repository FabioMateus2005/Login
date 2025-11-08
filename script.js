document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const errorMessage = document.getElementById('error-message');

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Evita o envio do formulário

        const username = loginForm.username.value;
        const password = loginForm.password.value;

        // Limpa mensagens de erro anteriores
        errorMessage.textContent = '';

        // Validação simples
        if (username === '' || password === '') {
            errorMessage.textContent = 'Por favor, preencha todos os campos.';
            return;
        }

        // Simula uma autenticação
        if (username === 'admin' && password === 'senha123') {
            alert('Login bem-sucedido!');
            // Aqui você poderia redirecionar o usuário para outra página
            // window.location.href = 'dashboard.html';
        } else {
            errorMessage.textContent = 'Usuário ou senha inválidos.';
        }
    });
});

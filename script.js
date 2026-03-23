/* ==========================================================================
   1. GERENCIAMENTO DE TEMA (DARK/LIGHT MODE)
   Lógica para persistência de preferências e alternância de classes.
   ========================================================================== */

const botaoTema = document.getElementById("temaBtn");

/**
 * Verifica o LocalStorage ao carregar a página para manter a 
 * preferência de cor do usuário.
 */
if (localStorage.getItem("tema") === "dark") {
    document.body.classList.add("dark");
}

/**
 * Evento de clique para alternar o tema e salvar o estado atual.
 */
if (botaoTema) {
    botaoTema.addEventListener("click", function () {
        document.body.classList.toggle("dark");

        // Salva o tema escolhido para ser lembrado no próximo acesso
        if (document.body.classList.contains("dark")) {
            localStorage.setItem("tema", "dark");
        } else {
            localStorage.setItem("tema", "light");
        }
    });
}

/* ==========================================================================
   2. FORMULÁRIO DE CONTATO
   Captura de dados, validação simples e feedback ao usuário.
   ========================================================================== */

const form = document.getElementById("formContato");

if (form) {
    form.addEventListener("submit", function(event) {
        
        // Impede que a página recarregue ao enviar o formulário
        event.preventDefault();

        // Captura os valores dos campos de entrada
        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const mensagem = document.getElementById("mensagem").value;

        // Validação: Verifica se algum campo está vazio
        if (nome === "" || email === "" || mensagem === "") {
            alert("Por favor, preencha todos os campos.");
        } else {
            alert("Mensagem enviada com sucesso!");
            form.reset(); // Limpa o formulário após o sucesso
        }

    });
}
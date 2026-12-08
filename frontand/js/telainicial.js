
// =====================================
// ESCOLA LIMPA - TELA DE LOGIN
// =====================================


// ELEMENTOS DO HTML

const formulario = document.getElementById("loginForm");

const email = document.getElementById("email");

const senha = document.getElementById("senha");

const mostrarSenha = document.getElementById("mostrarSenha");

const mensagem = document.getElementById("mensagem");


// =====================================
// MOSTRAR E OCULTAR SENHA
// =====================================

mostrarSenha.addEventListener("click", function () {

    if (senha.type === "password") {

        senha.type = "text";

        mostrarSenha.textContent = "🙈";

        mostrarSenha.setAttribute(
            "aria-label",
            "Ocultar senha"
        );

    } else {

        senha.type = "password";

        mostrarSenha.textContent = "👁";

        mostrarSenha.setAttribute(
            "aria-label",
            "Mostrar senha"
        );

    }

});


// =====================================
// FUNÇÃO DE LOGIN
// =====================================

formulario.addEventListener("submit", function (evento) {

    // Impede o recarregamento da página
    evento.preventDefault();

    // Pegar os valores digitados
    const usuario = email.value.trim();

    const senhaDigitada = senha.value;

    // Limpar mensagem anterior
    mensagem.textContent = "";

    mensagem.style.color = "#c62828";


    // =====================================
    // VALIDAR CAMPOS VAZIOS
    // =====================================

    if (usuario === "" || senhaDigitada === "") {

        mensagem.textContent =
            "Preencha todos os campos!";

        return;

    }


    // =====================================
    // VALIDAR E-MAIL
    // =====================================

    if (!email.validity.valid) {

        mensagem.textContent =
            "Digite um e-mail válido!";

        return;

    }


    // =====================================
    // VALIDAR SENHA
    // =====================================

    if (senhaDigitada.length < 4) {

        mensagem.textContent =
            "A senha deve ter pelo menos 4 caracteres!";

        return;

    }


    // =====================================
    // LOGIN REALIZADO
    // =====================================

    mensagem.style.color = "#078c3b";

    mensagem.textContent =
        "Login realizado com sucesso! 🌱";

    // Desabilitar botão durante o redirecionamento
    const botao = formulario.querySelector(
        ".btn-login"
    );

    botao.disabled = true;

    botao.textContent = "ENTRANDO...";

    // Abrir o Dashboard
    setTimeout(function () {

        window.location.href = "dashboard.html";

    }, 1000);

});



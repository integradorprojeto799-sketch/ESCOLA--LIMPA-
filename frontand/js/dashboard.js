
// ELEMENTOS PRINCIPAIS
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const toast = document.getElementById("toast");

// MOSTRAR MENSAGENS
function mostrarMensagem(texto) {

    toast.textContent = texto;

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);

}


// MENU LATERAL
menuToggle.addEventListener("click", () => {

    if (window.innerWidth <= 800) {

        sidebar.classList.toggle("open");

    } else {

        sidebar.classList.toggle("collapsed");

    }

});


// NAVEGAÇÃO DO MENU
const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(item => {

    item.addEventListener("click", (event) => {

        event.preventDefault();

        // REMOVER ITEM ATIVO
        menuItems.forEach(menu => {
            menu.classList.remove("active");
        });

        // ATIVAR ITEM SELECIONADO
        item.classList.add("active");

        const section = item.dataset.section;

        switch (section) {

            case "dashboard":

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

                mostrarMensagem("Bem-vindo ao Dashboard Escola Limpa!");

                break;

            case "acoes":

                document.getElementById("acoes").scrollIntoView({
                    behavior: "smooth"
                });

                mostrarMensagem("Confira as atividades sustentáveis!");

                break;

            case "relatorios":

                document.getElementById("relatorios").scrollIntoView({
                    behavior: "smooth"
                });

                mostrarMensagem("Confira o impacto ambiental!");

                break;

            case "conquistas":

                document.getElementById("conquistas").scrollIntoView({
                    behavior: "smooth"
                });

                mostrarMensagem("Veja suas conquistas!");

                break;

            case "perfil":

                mostrarMensagem("Área de perfil do aluno.");

                break;

        }

        // FECHAR MENU NO CELULAR
        if (window.innerWidth <= 800) {
            sidebar.classList.remove("open");
        }

    });

});


// NOTIFICAÇÕES
const notificationBtn = document.getElementById("notificationBtn");

notificationBtn.addEventListener("click", () => {

    mostrarMensagem(
        "Você tem 2 notificações sobre ações sustentáveis!"
    );

});


// PERFIL
const profileBtn = document.getElementById("profileBtn");

profileBtn.addEventListener("click", () => {

    mostrarMensagem("Bem-vindo à sua área de aluno!");

});


// CONQUISTAS
const achievementsBtn = document.getElementById("achievementsBtn");

achievementsBtn.addEventListener("click", () => {

    mostrarMensagem(
        "Parabéns! Você conquistou a medalha Guardião da Escola! 🏅"
    );

});


// ATIVIDADES
const activitiesBtn = document.getElementById("activitiesBtn");

activitiesBtn.addEventListener("click", () => {

    mostrarMensagem(
        "Você está acompanhando suas atividades recentes! 🌱"
    );

});


// BOTÃO SAIR
const logout = document.querySelector(".logout");

logout.addEventListener("click", (event) => {

    const confirmar = confirm(
        "Deseja realmente sair do Escola Limpa?"
    );

    if (!confirmar) {
        event.preventDefault();
    }

});

/*
==================================================
PLANEJAMENTO DO MENU RESPONSIVO

Entrada:
Clique no botão hambúrguer e eventos de teclado.

Processamento:
Verificar o estado atual do menu e alternar
sua visibilidade, atualizando os atributos
de acessibilidade.

Saída:
Menu aberto ou fechado conforme a interação
do usuário.
==================================================
*/

document.addEventListener("DOMContentLoaded", () => {

    // ==================================================
    // 1. SELEÇÃO DOS ELEMENTOS
    // ==================================================

    const menuNavegacao = document.querySelector(".menu-navegacao");
    const botaoMenu = document.querySelector(".menu-hamburguer");
    const listaNavegacao = document.querySelector("#lista-navegacao");

    // Interrompe a execução caso algum elemento não exista.
    if (!menuNavegacao || !botaoMenu || !listaNavegacao) {
        return;
    }

    // ==================================================
    // 2. FUNÇÃO PARA ABRIR O MENU
    // ==================================================

    function abrirMenu() {

        menuNavegacao.classList.add("menu-aberto");

        botaoMenu.setAttribute("aria-expanded", "true");
        botaoMenu.setAttribute("aria-label", "Fechar menu de navegação");
    }

    // ==================================================
    // 3. FUNÇÃO PARA FECHAR O MENU
    // ==================================================

    function fecharMenu() {

        menuNavegacao.classList.remove("menu-aberto");

        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu de navegação");
    }

    // ==================================================
    // 4. FUNÇÃO PARA ALTERNAR O MENU
    // ==================================================

    function alternarMenu() {

        const menuEstaAberto = botaoMenu.getAttribute("aria-expanded") === "true";

        if (menuEstaAberto) {
            fecharMenu();
        } else {
            abrirMenu();
        }
    }

    // ==================================================
    // 5. EVENTO DE CLIQUE NO BOTÃO
    // ==================================================

    botaoMenu.addEventListener("click", alternarMenu);

    // ==================================================
    // 6. FECHAR O MENU AO CLICAR EM UM LINK
    // ==================================================

    listaNavegacao.addEventListener("click", (evento) => {

        // Identifica o link clicado.
        const linkSelecionado = evento.target instanceof Element
            ? evento.target.closest("a")
            : null;

        // Verifica se o clique ocorreu em um link.
        if (!linkSelecionado) {
            return;
        }

        // Preserva a interação dos links que possuem submenu.
        if (linkSelecionado.classList.contains("link-dropdown")) {
            evento.preventDefault();
            return;
        }

        // Fecha o menu ao selecionar um link comum.
        fecharMenu();

    });

    // ==================================================
    // 7. FECHAR O MENU COM A TECLA ESCAPE
    // ==================================================

    document.addEventListener("keydown", (evento) => {

        if (evento.key === "Escape" &&
            botaoMenu.getAttribute("aria-expanded") === "true") {

            fecharMenu();

            // Devolve o foco ao botão.
            botaoMenu.focus();
        }

    });

    // ==================================================
    // 8. FECHAR AO CLICAR FORA DO MENU
    // ==================================================

    document.addEventListener("click", (evento) => {

        const cliqueDentroDoMenu = menuNavegacao.contains(evento.target);

        if (!cliqueDentroDoMenu) {
            fecharMenu();
        }

    });

    // ==================================================
    // 9. AJUSTAR O MENU AO REDIMENSIONAR A TELA
    // ==================================================

    const consultaResponsiva = window.matchMedia("(min-width: 1001px)");

    consultaResponsiva.addEventListener("change", (evento) => {

        if (evento.matches) {
            fecharMenu();
        }

    });

});
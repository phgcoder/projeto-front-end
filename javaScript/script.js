/* ==========================================================
   CENTRAL LIVRO
   Funcionalidade: Pesquisa de livros pelo título ou autor.
   Os dados são obtidos do array criado em catalog.js.
========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Seleciona os elementos da pesquisa.
    const formularioBusca = document.querySelector("#formulario-busca");
    const campoBusca = document.querySelector("#campo-busca");
    const resultadoBusca = document.querySelector("#resultado-busca");

    // Verifica se os elementos existem na página.
    if (!formularioBusca || !campoBusca || !resultadoBusca) {
        return;
    }

    // Recupera os livros disponibilizados pelo catalog.js.
    const livros = window.catalogoCentralLivro?.livros ?? [];

    // Verifica se o catálogo foi carregado.
    if (livros.length === 0) {
        console.error("Não foi possível carregar os livros do catálogo.");
        return;
    }

    /*
       Normaliza o texto pesquisado.

       1. Converte letras para minúsculas.
       2. Remove acentos.
       3. Remove espaços desnecessários.
    */
    function normalizarTexto(texto) {

        return texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();

    }

    // Executa a pesquisa utilizando os objetos do catálogo.
    function pesquisarLivros() {

        const pesquisa = normalizarTexto(campoBusca.value);

        // Utiliza filter() para localizar os livros correspondentes.
        const livrosEncontrados = livros.filter(function (livro) {
            const titulo = normalizarTexto(livro.titulo);
            const autor = normalizarTexto(livro.autor);
            const categoria = normalizarTexto(livro.categoria);

            return titulo.includes(pesquisa) ||
                autor.includes(pesquisa) ||
                categoria.includes(pesquisa);
        });

        // Esconde inicialmente todos os cards.
        livros.forEach(function (livro) {
            livro.elemento.hidden = true;
        });

        // Esconde inicialmente todas as categorias.
        const categorias = document.querySelectorAll(".categoria");

        categorias.forEach(function (categoria) {
            categoria.hidden = true;
        });

        // Mostra os livros encontrados e suas categorias.
        livrosEncontrados.forEach(function (livro) {

            livro.elemento.hidden = false;

            const categoria = livro.elemento.closest(".categoria");

            if (categoria) {
                categoria.hidden = false;
            }

        });

        // Atualiza a mensagem de resultado.
        if (pesquisa === "") {

            resultadoBusca.textContent = "";

        } else if (livrosEncontrados.length === 0) {

            resultadoBusca.textContent =
                "Nenhum livro encontrado. Tente outro título ou autor.";

        } else {

            resultadoBusca.textContent =
                `${livrosEncontrados.length} livro(s) encontrado(s).`;

        }

    }

    // Pesquisa ao enviar o formulário.
    formularioBusca.addEventListener("submit", function (evento) {

        evento.preventDefault();

        pesquisarLivros();

    });

    // Pesquisa automaticamente enquanto o usuário digita.
    campoBusca.addEventListener("input", pesquisarLivros);

});
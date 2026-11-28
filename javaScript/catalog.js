/*
==================================================
PLANEJAMENTO DO CATÁLOGO INTERATIVO

Tema:
Organização e análise do catálogo de livros da Central Livro.

Entrada:
Informações dos livros presentes nos cards HTML.

Processamento:
Percorrer os cards e extrair suas informações.

Saída:
Criar uma lista de objetos que será utilizada
nas funcionalidades interativas do catálogo.
==================================================
*/

// ================================================
// FUNÇÃO DE CLASSIFICAÇÃO DOS GÊNEROS
// ================================================

function classificarGenero(categoria) {

    switch (categoria) {

        case "Fantasia":
            return "Fantasia";

        case "Romance":
            return "Romance";

        case "Ação e aventura":
            return "Ação e aventura";

        case "Suspense e terror":
            return "Suspense e terror";

        case "Tecnologia":
            return "Tecnologia";

        case "Literatura brasileira":
            return "Literatura brasileira";

        default:
            return "Categoria não identificada";
    }
}

// ================================================
// 1. CRIAÇÃO DA LISTA DE LIVROS
// ================================================

// Array que armazenará os objetos dos livros.
const livrosCatalogo = [];

// Seleciona todos os cards existentes nas categorias.
const cardsLivros = document.querySelectorAll(
    ".categoria .livro-card"
);

// ================================================
// 2. EXTRAÇÃO DOS DADOS DOS CARDS
// ================================================

// Percorre cada card encontrado no HTML.
for (const card of cardsLivros) {

    // Localiza a categoria à qual o livro pertence.
    const categoriaElemento = card.closest(".categoria");

    // Recupera as informações do livro.
    const titulo = card.querySelector(
        ".livro-info h4"
    )?.textContent.trim() ?? "";

    const autor = card.querySelector(
        ".livro-info p"
    )?.textContent.trim() ?? "";

    const imagem = card.querySelector("img");

    const avaliacaoTexto = card.querySelector(
        ".avaliacao"
    )?.textContent.trim() ?? "";

    // Recupera o nome da categoria.
    const categoria = categoriaElemento?.querySelector(
        ".categoria-cabecalho h3"
    )?.textContent.trim() ?? "";

    // Recupera o identificador presente no link.
    const enderecoLivro = new URL(card.href);

    const id = enderecoLivro.searchParams.get("livro");

    // Conta a quantidade de estrelas da avaliação.
    const avaliacao = Number(
        (avaliacaoTexto.match(/★/g) || []).length
    );

    // Cria um objeto representando o livro.
    const livro = {
        id: id,
        titulo: titulo,
        autor: autor,
        categoria: classificarGenero(categoria),
        imagem: imagem?.getAttribute("src") ?? "",
        textoAlternativo: imagem?.alt ?? "",
        avaliacao: avaliacao,
        link: card.getAttribute("href"),

        // Guarda a referência ao card HTML original.
        elemento: card
    };

    // Adiciona o objeto ao array.
    livrosCatalogo.push(livro);
}

// ================================================
// 3. CLASSIFICAÇÃO E CONTABILIZAÇÃO
// ================================================

// Agrupa os livros e contabiliza cada categoria.
const resumoCategorias = livrosCatalogo.reduce(
    (acumulador, livro) => {

        const categoria = livro.categoria;

        if (acumulador[categoria]) {

            acumulador[categoria]++;

        } else {

            acumulador[categoria] = 1;

        }

        return acumulador;

    },
    {}
);

// ================================================
// 4. CONFERÊNCIA DOS DADOS
// ================================================

console.log(
    "Quantidade de livros encontrados:",
    livrosCatalogo.length
);

console.table(livrosCatalogo);

// Disponibiliza os dados para as próximas funcionalidades.
window.catalogoCentralLivro = {
    livros: livrosCatalogo
};

// ================================================
// 5. GERAÇÃO DO RESUMO DO CATÁLOGO
// ================================================

// Transforma as categorias em uma lista de objetos.
const estatisticasCatalogo = Object.entries(
    resumoCategorias
).map(([categoria, quantidade]) => {

    return {
        genero: categoria,
        quantidade: quantidade
    };

});

// Disponibiliza também as estatísticas do catálogo.
window.catalogoCentralLivro.estatisticas = estatisticasCatalogo;

// ================================================
// 6. EXIBIÇÃO DAS ESTATÍSTICAS
// ================================================

console.log("RESUMO DO CATÁLOGO");

console.table(estatisticasCatalogo);

console.log(
    "Total de livros:",
    livrosCatalogo.length
);
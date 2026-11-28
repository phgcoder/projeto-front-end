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
    const categoria = categoriaElemento.querySelector(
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
        categoria: categoria,
        imagem: imagem?.getAttribute("src") ?? "",
        textoAlternativo: imagem?.alt ?? "",
        avaliacao: avaliacao,
        link: card.getAttribute("href")
    };

    // Adiciona o objeto ao array.
    livrosCatalogo.push(livro);
}

// ================================================
// 3. CONFERÊNCIA DOS DADOS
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
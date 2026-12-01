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
// DADOS COMPLEMENTARES DOS LIVROS
// Sinopse e preço individual de cada obra.
// ================================================

const dadosComplementares = {

    // FANTASIA
    "o-hobbit": {
        descricao: "Bilbo Bolseiro, um hobbit que aprecia uma vida tranquila, tem sua rotina transformada quando é convidado a participar de uma aventura ao lado de um grupo de anões. Durante a jornada, ele enfrenta perigos, encontra criaturas extraordinárias e descobre sua própria coragem.",
        preco: 49.90
    },

    "nome-do-vento": {
        descricao: "Kvothe, um jovem conhecido por suas habilidades extraordinárias, conta a história de sua vida, desde a infância entre artistas itinerantes até sua busca por conhecimento em uma universidade onde aprende sobre magia, música e mistérios antigos.",
        preco: 59.90
    },

    "harry-potter": {
        descricao: "Harry Potter descobre, ao completar onze anos, que é um bruxo e recebe um convite para estudar na Escola de Magia e Bruxaria de Hogwarts. Lá, ele faz amigos, conhece o mundo mágico e começa a descobrir os segredos de seu passado.",
        preco: 44.90
    },

    "cronicas-de-narnia": {
        descricao: "Quatro irmãos encontram uma passagem para Nárnia, um mundo fantástico dominado por uma feiticeira. Nesse lugar extraordinário, eles vivem uma aventura que envolve criaturas mágicas, coragem e a luta pela liberdade.",
        preco: 54.90
    },

    "senhor-dos-aneis": {
        descricao: "Frodo Bolseiro recebe a missão de destruir um poderoso anel capaz de colocar toda a Terra-média sob o domínio de Sauron. Ao lado de seus companheiros, ele enfrenta uma jornada repleta de perigos e desafios.",
        preco: 69.90
    },

    "eragon": {
        descricao: "Eragon, um jovem fazendeiro, encontra uma misteriosa pedra azul que revela ser um ovo de dragão. A partir desse encontro, ele passa a fazer parte de um mundo de magia, batalhas e antigos conflitos.",
        preco: 49.90
    },

    // ROMANCE
    "orgulho-e-preconceito": {
        descricao: "Elizabeth Bennet vive em uma sociedade marcada por convenções sociais e expectativas sobre o casamento. Ao conhecer o reservado Sr. Darcy, ela enfrenta seus próprios preconceitos e descobre que as primeiras impressões podem ser enganosas.",
        preco: 39.90
    },

    "culpa-das-estrelas": {
        descricao: "Hazel Grace e Augustus Waters se conhecem em um grupo de apoio e desenvolvem uma relação marcada pelo carinho, pelo humor e pelas dificuldades da vida. Juntos, eles descobrem novas maneiras de enxergar o amor e o futuro.",
        preco: 42.90
    },

    "como-eu-era-antes-de-voce": {
        descricao: "Louisa Clark aceita trabalhar como cuidadora de Will Traynor, um homem que teve sua vida transformada após um acidente. Com personalidades diferentes, os dois desenvolvem uma relação que muda a maneira como enxergam o mundo.",
        preco: 46.90
    },

    "diario-de-uma-paixao": {
        descricao: "Noah e Allie vivem um intenso romance durante a juventude, mas circunstâncias da vida acabam separando os dois. Anos depois, suas lembranças revelam uma história sobre amor, escolhas e compromisso.",
        preco: 41.90
    },

    "um-dia": {
        descricao: "Emma e Dexter se conhecem na noite de formatura e passam a ter suas vidas acompanhadas em um mesmo dia de diferentes anos. Ao longo do tempo, a amizade entre eles enfrenta mudanças, encontros e desencontros.",
        preco: 44.90
    },

    "hipotese-do-amor": {
        descricao: "Olive Smith, uma estudante de doutorado, acaba envolvendo-se em um relacionamento de mentira com o professor Adam Carlsen. O que começa como um acordo conveniente passa a despertar sentimentos inesperados.",
        preco: 49.90
    },

    // AÇÃO E AVENTURA
    "ilha-do-tesouro": {
        descricao: "Jim Hawkins encontra um mapa que indica a localização de um tesouro escondido. Ao embarcar em uma expedição marítima, ele se envolve em uma aventura repleta de piratas, segredos e disputas.",
        preco: 34.90
    },

    "tres-mosqueteiros": {
        descricao: "O jovem D'Artagnan chega a Paris com o objetivo de se tornar mosqueteiro do rei. Ao conhecer Athos, Porthos e Aramis, ele forma uma amizade marcada por duelos, intrigas políticas e aventuras.",
        preco: 39.90
    },

    "conde-de-monte-cristo": {
        descricao: "Edmond Dantès é vítima de uma conspiração e passa anos preso injustamente. Após conseguir escapar, ele encontra um tesouro e retorna à sociedade decidido a enfrentar aqueles que destruíram sua vida.",
        preco: 49.90
    },

    "jogos-vorazes": {
        descricao: "Em uma sociedade dividida em distritos, Katniss Everdeen se oferece para participar dos Jogos Vorazes no lugar de sua irmã. Em uma competição televisionada e mortal, ela precisa lutar pela sobrevivência.",
        preco: 45.90
    },

    "maze-runner": {
        descricao: "Thomas acorda em um lugar desconhecido chamado Clareira, cercado por jovens que não se lembram de seu passado. Ao tentar compreender o labirinto que os cerca, ele descobre que a sobrevivência depende de desvendar seus mistérios.",
        preco: 47.90
    },

    "perdido-em-marte": {
        descricao: "Após uma missão espacial dar errado, o astronauta Mark Watney fica preso em Marte e é considerado morto pela equipe. Isolado e com recursos limitados, ele precisa utilizar seus conhecimentos científicos para sobreviver.",
        preco: 52.90
    },

    // SUSPENSE E TERROR
    "it-a-coisa": {
        descricao: "Na cidade de Derry, um grupo de amigos enfrenta uma entidade assustadora que assume diferentes formas e aterroriza crianças. Anos depois, eles precisam retornar para enfrentar novamente o mal que marcou suas vidas.",
        preco: 59.90
    },

    "o-iluminado": {
        descricao: "Jack Torrance aceita trabalhar como zelador de um hotel isolado durante o inverno, levando sua esposa e seu filho. Com o passar do tempo, forças misteriosas começam a afetar sua mente e transformar o local em um cenário de terror.",
        preco: 49.90
    },

    "dracula": {
        descricao: "Por meio de cartas, diários e relatos, a história acompanha a ameaça do Conde Drácula, uma criatura misteriosa que deixa seu castelo na Transilvânia e passa a espalhar o terror em território inglês.",
        preco: 37.90
    },

    "paciente-silenciosa": {
        descricao: "Alicia Berenson é uma pintora que, após um acontecimento misterioso, deixa de falar. Intrigado pelo caso, o psicoterapeuta Theo Faber decide investigar o passado da paciente em busca da verdade.",
        preco: 46.90
    },

    "garota-exemplar": {
        descricao: "No dia do aniversário de casamento, Amy desaparece e seu marido, Nick, passa a ser o principal suspeito. Conforme a investigação avança, segredos e versões contraditórias revelam uma história cheia de reviravoltas.",
        preco: 48.90
    },

    "assombracao-casa-colina": {
        descricao: "Um grupo de pessoas é convidado a passar um período em uma antiga mansão conhecida por seus acontecimentos sobrenaturais. Durante a estadia, fenômenos inexplicáveis começam a afetar os visitantes.",
        preco: 42.90
    },

    // TECNOLOGIA
    "clean-code": {
        descricao: "Robert C. Martin apresenta princípios e práticas para escrever códigos mais limpos, organizados e fáceis de manter. A obra aborda nomes, funções, estruturas e técnicas que ajudam desenvolvedores a melhorar a qualidade do software.",
        preco: 89.90
    },

    "programador-pragmatico": {
        descricao: "Andrew Hunt e David Thomas apresentam práticas para desenvolver software com mais eficiência, responsabilidade e qualidade. O livro aborda desde a organização do trabalho até técnicas de programação e resolução de problemas.",
        preco: 79.90
    },

    "javascript": {
        descricao: "Esta obra apresenta os principais recursos da linguagem JavaScript, incluindo tipos de dados, funções, objetos, programação assíncrona e manipulação de páginas web. É uma referência para quem deseja aprofundar seus conhecimentos na linguagem.",
        preco: 99.90
    },

    "html-css": {
        descricao: "Jon Duckett apresenta os fundamentos de HTML e CSS de maneira visual e organizada. O livro ensina como estruturar páginas, aplicar estilos e construir interfaces para a web.",
        preco: 74.90
    },

    "entendendo-algoritmos": {
        descricao: "Aditya Bhargava apresenta conceitos fundamentais de algoritmos e estruturas de dados com exemplos visuais e explicações acessíveis. A obra aborda temas como pesquisa, ordenação, recursão e grafos.",
        preco: 64.90
    },

    "eloquent-javascript": {
        descricao: "Marijn Haverbeke apresenta os fundamentos e recursos avançados de JavaScript por meio de exemplos e exercícios práticos. O conteúdo explora programação, estruturas de dados, funções e desenvolvimento para a web.",
        preco: 84.90
    },

    // LITERATURA BRASILEIRA
    "dom-casmurro": {
        descricao: "Bentinho narra sua história de amor com Capitu e relembra os acontecimentos que marcaram sua vida. Entre memórias, ciúmes e dúvidas, o romance apresenta uma das questões mais conhecidas da literatura brasileira.",
        preco: 29.90
    },

    "o-cortico": {
        descricao: "Em um cortiço no Rio de Janeiro do século XIX, diferentes personagens convivem em meio a conflitos, ambições e transformações sociais. A narrativa apresenta aspectos da sociedade brasileira daquele período.",
        preco: 32.90
    },

    "capitaes-da-areia": {
        descricao: "A obra acompanha um grupo de meninos em situação de abandono que vive nas ruas de Salvador. Por meio de suas experiências, Jorge Amado aborda desigualdade social, amizade e a busca por melhores condições de vida.",
        preco: 34.90
    },

    "vidas-secas": {
        descricao: "Uma família de retirantes enfrenta a seca e a pobreza no sertão nordestino. Acompanhando Fabiano, Sinhá Vitória, seus filhos e a cachorra Baleia, a narrativa retrata a luta pela sobrevivência.",
        preco: 31.90
    },

    "hora-da-estrela": {
        descricao: "Macabéa é uma jovem nordestina que vive no Rio de Janeiro e enfrenta uma rotina marcada pela simplicidade e pela invisibilidade social. A narrativa acompanha seus sonhos, dificuldades e encontros.",
        preco: 33.90
    },

    "auto-da-compadecida": {
        descricao: "João Grilo e Chicó vivem aventuras no sertão nordestino, envolvendo-se em situações cômicas e inesperadas. A obra mistura humor, crítica social e elementos da cultura popular brasileira.",
        preco: 35.90
    }

};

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

    // Recupera a sinopse e o preço do livro.
    const dadosLivro = dadosComplementares[id];

    // Cria um objeto representando o livro.
    const livro = {
        id: id,
        titulo: titulo,
        autor: autor,
        categoria: classificarGenero(categoria),
        imagem: imagem?.getAttribute("src") ?? "",
        textoAlternativo: imagem?.alt ?? "",
        avaliacao: avaliacao,

        // Informações específicas de cada obra.
        descricao: dadosLivro?.descricao ?? "Sinopse indisponível.",
        preco: dadosLivro?.preco ?? 0,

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
// 4. ORGANIZAÇÃO DOS DADOS PARA EXIBIÇÃO
// ================================================

// Utiliza map() para criar uma representação
// simplificada dos livros do catálogo.

const livrosParaExibicao = livrosCatalogo.map((livro) => {

    return {
        id: livro.id,
        titulo: livro.titulo,
        autor: livro.autor,
        categoria: livro.categoria,
        elemento: livro.elemento
    };

});


// ================================================
// 5. CONFERÊNCIA DOS DADOS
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

// Disponibiliza também a representação simplificada dos livros.
window.catalogoCentralLivro.livrosParaExibicao = livrosParaExibicao;

// ================================================
// 6. CRIAÇÃO DA LISTA DINÂMICA DE LIVROS
// ================================================

// Localiza o espaço reservado no HTML.
const areaAtalhos = document.querySelector("#atalhos-catalogo");

// Verifica se o espaço existe.
if (areaAtalhos) {

    // Cria a lista que receberá os livros.
    const listaDinamica = document.createElement("ul");

    listaDinamica.classList.add("lista-atalhos-livros");

    // Seleciona o primeiro livro de cada gênero.
    const livrosDestaque = livrosParaExibicao.filter(
        (livro, indice, lista) => {

            return lista.findIndex(
                item => item.categoria === livro.categoria
            ) === indice;

        }
    );

    // Cria os itens da lista dinamicamente.
    for (const livro of livrosDestaque) {

        const itemLista = document.createElement("li");

        const botaoLivro = document.createElement("button");

        botaoLivro.type = "button";

        botaoLivro.textContent =
            `${livro.titulo} — ${livro.categoria}`;

        botaoLivro.classList.add("botao-atalho-livro");

        // Armazena o identificador do livro no botão.
        botaoLivro.dataset.livroId = livro.id;

        itemLista.appendChild(botaoLivro);

        listaDinamica.appendChild(itemLista);

    }

    // Insere a lista completa na página.
    areaAtalhos.appendChild(listaDinamica);

    // ================================================
    // 7. DELEGAÇÃO DE EVENTOS NA LISTA DINÂMICA
    // ================================================

    listaDinamica.addEventListener("click", (evento) => {

        // Identifica o botão que recebeu o clique.
        const botaoSelecionado = evento.target instanceof Element
            ? evento.target.closest(".botao-atalho-livro")
            : null;

        // Interrompe caso o clique não tenha sido em um botão.
        if (!botaoSelecionado) {
            return;
        }

        // Recupera o identificador do livro selecionado.
        const identificador = botaoSelecionado.dataset.livroId;

        // Localiza o objeto correspondente no catálogo original.
        const livroSelecionado = livrosCatalogo.find(
            livro => livro.id === identificador
        );

        // Verifica se o livro foi encontrado.
        if (livroSelecionado) {

            // Localiza e destaca o card original no catálogo.
            livroSelecionado.elemento.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            // Devolve o foco ao card localizado.
            livroSelecionado.elemento.focus({
                preventScroll: true
            });

        }

    });

}

// ================================================
// 8. GERAÇÃO DO RESUMO DO CATÁLOGO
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
// 9. EXIBIÇÃO DAS ESTATÍSTICAS
// ================================================

console.log("RESUMO DO CATÁLOGO");

console.table(estatisticasCatalogo);

console.log(
    "Total de livros:",
    livrosCatalogo.length
);
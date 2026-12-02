<div align="center">

# 📚 CENTRAL LIVRO

### Sua história começa aqui.

**Projeto Integrador — Desenvolvimento Front-end para Web**

Uma livraria digital desenvolvida para facilitar a descoberta de livros, autores e novas experiências de leitura, com uma interface intuitiva, responsiva e acessível.

</div>

---

## 📖 Sobre o projeto

A **Central Livro** é um projeto acadêmico de desenvolvimento front-end que simula uma livraria digital organizada por gêneros literários.

O sistema foi desenvolvido para leitores que desejam explorar diferentes categorias, conhecer obras e autores e encontrar novas opções de leitura.

A plataforma apresenta um catálogo de livros, pesquisa por título ou autor, páginas individuais com informações das obras e conteúdo audiovisual.

O objetivo é aplicar os conhecimentos de HTML5, CSS3 e JavaScript, desenvolvendo uma interface funcional, organizada e adaptável a diferentes dispositivos.

## ✨ Funcionalidades

- Navegação por gêneros e subgêneros literários.
- Catálogo organizado por categorias.
- Pesquisa de livros por título, autor e categoria.
- Normalização da pesquisa para facilitar a localização dos livros.
- Cards com capas, títulos, autores e avaliações.
- Página individual com informações e sinopse dos livros.
- Exibição de preços e seleção de quantidade.
- Menu responsivo com navegação por categorias.
- Conteúdo audiovisual com diferentes formatos de vídeo.
- Posters personalizados para os vídeos.
- Reprodução e pausa dos vídeos conforme a visibilidade na tela.
- Recursos de acessibilidade, como textos alternativos, labels e atributos ARIA.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Aplicação no projeto |
|---|---|
| HTML5 | Estruturação semântica das páginas e formulários. |
| CSS3 | Estilização, identidade visual, layouts e responsividade. |
| JavaScript | Pesquisa, manipulação do DOM, eventos e interatividade. |
| SVG | Elementos gráficos vetoriais relacionados à identidade visual. |
| Git | Controle de versão do projeto. |
| GitHub | Hospedagem do repositório e gerenciamento do código. |

O projeto utiliza JavaScript puro, sem dependência de frameworks front-end como React, Bootstrap ou jQuery.

## 🖼️ Capturas de tela

As capturas de tela apresentam a interface da Central Livro em diferentes dispositivos e funcionalidades.

As imagens devem ser armazenadas em `assets/images/`.

### 💻 Versão desktop

<p align="center">
  <img src="assets/imagens/captura-desktop.png" alt="Página inicial da Central Livro visualizada em um computador" width="850">
</p>

### 📱 Versão mobile

<p align="center">
  <img src="assets/imagens/captura-mobile.jpeg" alt="Página inicial da Central Livro visualizada em um celular" width="320">
</p>

### 📚 Catálogo de livros

<p align="center">
  <img src="assets/imagens/captura-desktop2.png" alt="Catálogo de livros organizado por gêneros literários" width="850">
</p>

### 🔎 Pesquisa de livros

<p align="center">
  <img src="assets/imagens/pesquisa-livro.png" alt="Funcionalidade de pesquisa de livros da Central Livro" width="850">
</p>

### 📘 Detalhes de um livro

<p align="center">
  <img src="assets/imagens/detalhes-livro.png" alt="Página com detalhes, sinopse e preço de um livro" width="850">
</p>

## 📂 Estrutura do projeto

Árvore resumida da organização do repositório:

```text
projeto-front-end/
│
├── assets/
│   ├── imagens/
│   │   ├── capas/
│   │   └── captura-desktop.png
│   │   └── captura-desktop2.png
│   │   └── captura-mobile.jpeg
│   │   └── central_livro_leia_junto_16x9.png
│   │   └── central_livro_proxima_leitura_16x9.png
│   │   └── Grandes histórias esperam por você.png
│   │   └── logo1.ico
│   │   └── detalhes-livro.png
│   │   └── pesquisa-livro.png
│   │
│   └── videos/
│       ├── pilha-de-livros.mp4
│       ├── legendas-leitura.vtt
│       ├── leitura-compartilhada.mp4
│       ├── legedendas-pilha.vtt
│       ├── escolhendo-livros.mp4
│       ├── legendas-escolha.vtt
│
├── css/
│   ├── style.css
│   ├── root.css
│   ├── reset.css
│   ├── header.css
│   ├── menu.css
│   ├── catalog.css
│   ├── form.css
│   ├── video.css
│   ├── foot.css
│   ├── responsive.css
│   └── svg.css
│   └── login_cadastro.css
│
├── javaScript/
│   ├── catalog.js
│   ├── script.js
│   ├── livro.js
│   ├── menu.js
│   └── video.js
│
├── docs-modelagem/
│
├── index.html
├── livro.html
├── login.html
├── cadastro.html
├── README.md
└── .gitignore
```

> **Atenção:** a árvore acima precisa ser conferida depois da reorganização das pastas. O documento do professor exige os diretórios `js/` e `assets/images/`, em letras minúsculas. Portanto, os nomes atuais `javaScript/` e `assets/imagens/` devem ser ajustados, juntamente com os caminhos referenciados nos arquivos HTML, CSS e JavaScript.

## 🚀 Como executar

### 1. Clonar o repositório

Abra o terminal e execute:

```bash
git clone https://github.com/phgcoder/projeto-front-end.git
```

### 2. Acessar a pasta

```bash
cd projeto-front-end
```

### 3. Abrir o projeto

Abra a pasta no Visual Studio Code.

É possível executar o projeto de duas maneiras:

**Diretamente pelo navegador:**

1. Localize o arquivo `index.html`.
2. Abra o arquivo no navegador.

**Utilizando o Live Server:**

1. Abra o projeto no Visual Studio Code.
2. Instale a extensão Live Server, caso necessário.
3. Clique com o botão direito em `index.html`.
4. Selecione **Open with Live Server**.

### 4. Verificações

Após abrir o projeto:

- Teste a navegação entre as páginas.
- Verifique a pesquisa e os filtros do catálogo.
- Teste os formulários.
- Confira a reprodução dos vídeos e suas legendas.
- Teste a interface em desktop e dispositivos móveis.
- Abra o DevTools (`F12`) e confira o Console e a aba Network.
- Verifique se não existem erros JavaScript ou arquivos com resposta `404`.

## 🧭 Mapa de requisitos do professor

A tabela abaixo relaciona os requisitos da entrega final aos arquivos e seções responsáveis por sua implementação.

### 1. Repositório e organização

| Requisito | Arquivo ou local |
|---|---|
| Repositório público no GitHub | Repositório Central Livro |
| Organização das pastas | Raiz do projeto |
| Caminhos relativos | Arquivos HTML, CSS, JS e recursos |
| Histórico de commits convencionais | Histórico do Git |
| Trabalho com branches e Pull Requests | GitHub |
| Versão final na branch principal | Branch `main` |
| Documentação do projeto | `README.md` |

### 2. HTML5

| Requisito | Arquivo ou seção |
|---|---|
| Estrutura HTML5, idioma e metadados | Todas as páginas HTML |
| Título principal e descrição do projeto | `index.html` — cabeçalho |
| Lista com pelo menos três itens | `index.html` — navegação e conteúdo |
| Tabela com dados reais do tema | `index.html` — seção a conferir |
| Link externo seguro | Página HTML correspondente |
| Imagens com textos alternativos | `index.html` e `livro.html` |
| Estrutura semântica | `header`, `nav`, `main`, `section` e `footer` |
| Formulário com validações | `cadastro.html` e `login.html` |
| Vídeos com dois formatos | `index.html` — seções de vídeo |
| Poster e legendas | `index.html` — elementos `<video>` e `<track>` |
| Ilustração vetorial | `index.html` — seção de destaque |

### 3. CSS3

| Requisito | Arquivo ou seção |
|---|---|
| Reset CSS e arquivo principal | `css/reset.css` e `css/style.css` |
| Variáveis CSS | `css/root.css` |
| Classes reutilizáveis | Arquivos CSS dos componentes |
| Seletores de classe, ID e combinadores | Arquivos CSS |
| Box model | Arquivos CSS dos componentes |
| Estados de interação dos links | CSS de navegação |
| Estilização de listas e tabelas | CSS correspondente |
| Tipografia com unidades `rem` | CSS de tipografia |
| Navbar com Flexbox | `css/menu.css` |
| Estado ativo da navegação | `css/menu.css` |
| Dropdown e menu responsivo | `css/menu.css` |
| Layout com Grid e efeitos de interação | CSS do catálogo |
| Responsividade | `css/responsive.css` |

### 4. JavaScript

| Requisito | Arquivo ou função |
|---|---|
| Planejamento: tema, entrada, processamento e saída | `javaScript/catalog.js` |
| Array de objetos com informações dos livros | `javaScript/catalog.js` |
| Classificação por gênero com `switch` | `classificarGenero()` |
| Estruturas condicionais e laços | `javaScript/catalog.js` e `javaScript/script.js` |
| Funções e escopo local | Arquivos JavaScript |
| Conversão explícita com `Number()` | `javaScript/livro.js` |
| Manipulação de arrays com `map`, `filter` e `reduce` | `javaScript/catalog.js` |
| Criação de elementos com `createElement` e `textContent` | `javaScript/catalog.js` |
| Delegação de eventos | `javaScript/catalog.js` e `javaScript/livro.js` |
| Pesquisa dinâmica | `normalizarTexto()` e `pesquisarLivros()` |
| Eventos `input` e `change` | `javaScript/script.js` e `javaScript/livro.js` |
| Atualização dinâmica de mensagens | Elementos com `aria-live` |
| Botão acessível do menu | `menu.js` e `index.html` |
| Reprodução e pausa dos vídeos | `javaScript/video.js` |
| Carregamento dos scripts com `defer` | Páginas HTML |

### 5. Acessibilidade e qualidade

| Requisito | Arquivo ou seção |
|---|---|
| Textos alternativos descritivos | Arquivos HTML |
| Labels associados aos campos | `login.html` e `cadastro.html` |
| Atributos ARIA | HTML e JavaScript |
| Foco visível | Arquivos CSS |
| Navegação por teclado | Menu, formulários e controles |
| Código organizado e comentado | HTML, CSS e JavaScript |
| Ausência de erros no Console | DevTools |
| Ausência de erros 404 | DevTools — Network |

> **Observação:** o mapa identifica os locais previstos de implementação. Antes da entrega, confira cada requisito no código atualizado e acrescente os números de linha ou nomes específicos das funções. Não considere atendido um item que ainda não tenha sido implementado ou testado.

## 👤 Autor

| Informação | Dados |
|---|---|
| Nome | `PEDRO HENRIQUE GALDINO DA SILVA` |
| RGM | `48182699` |
| Curso | Análise e Desenvolvimento de Sistemas |
| Disciplina | Desenvolvimento Front-end para Web |
| Projeto | Central Livro |

## 📌 Considerações finais

A Central Livro foi desenvolvida como projeto acadêmico com o objetivo de consolidar os conhecimentos adquiridos durante a disciplina de Desenvolvimento Front-end para Web.

O projeto reúne conceitos de estruturação HTML, estilização CSS, programação JavaScript, manipulação do DOM, responsividade e acessibilidade.

---

<div align="center">

**📚 CENTRAL LIVRO**

*Sua história começa aqui.*

Desenvolvido como Projeto Integrador — Desenvolvimento Front-end para Web.

</div>
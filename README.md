# 🦸‍♂️ Marvel News - Angular Blog
O **Marvel News** é um portal de notícias moderno e responsivo focado no universo Marvel. Desenvolvido em Angular, o projeto simula um blog dinâmico utilizando uma arquitetura modular baseada em componentes, rotas inteligentes e renderização de dados reativos.

---

## 🚀 Funcionalidades

*   **⚡ Navegação Fluida:** Sistema de rotas (`RouterModule`) configurado para transições suaves entre a home e a página de conteúdo.
*   **📰 Cards Dinâmicos:** Exibição de notícias em destaque usando componentes reutilizáveis (`BigCard`, `SmallCard`).

---

## 🛠️ Arquitetura e Componentes

O projeto foi estruturado seguindo as melhores práticas do ecossistema Angular:

*   `MenuBarComponent`: Cabeçalho global com logo customizada, menu de categorias e links sociais.
*   `MenuTitleComponent`: Título estilizado e impactante do portal.
*   `BigCardComponent`: Componente de destaque para a notícia principal do dia (utiliza propriedades dinâmicas como `id`, `photoCover`, `cardTitle` e `cardDescription`).
*   `SmallCardComponent`: Componente de destaque para outras notícias do dia (utiliza propriedades dinâmicas como `id`, `photoCover`, `cardTitle` e `cardDescription`).
*   `ContentComponent`: Página detalhada que consome o ID da rota para exibir a notícia completa.

---

## 🔧 Pré-requisitos & Instalação

Antes de começar, você precisará ter o [Node.js](https://nodejs.org/) e o [Angular CLI](https://github.com/angular/angular-cli) (versão 14.1.2 ou superior) instalados em sua máquina.

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/VitorBarateli/Angular-Blog.git
   ```
2. **Entre no diretório do projeto:**
   ```bash
   cd Angular-Blog
   ```
3. **Execute o comando abaixo para iniciar o servidor local:**
   ```bash
   ng serve
   ```

## 💻 Scripts Disponíveis
### Build para Produção
Para gerar os arquivos de produção na pasta dist/:
   ```bash
   ng build
   ```
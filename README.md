# 🎮 DealHunter — Rastreador de Ofertas de Jogos de PC

**DealHunter** é uma aplicação web moderna e responsiva desenvolvida em **React JS** com o objetivo de ajudar jogadores de PC a economizar dinheiro, buscando e comparando as melhores promoções de jogos de PC em tempo real de diversas lojas digitais (como Steam, GOG, Epic Games Store, Humble Store, e muito mais).

A aplicação consome a API pública e 100% gratuita do **CheapShark**, não necessitando de chaves de API para rodar, facilitando o deploy rápido e seguro.

---

## 🛠️ Tecnologias e Bibliotecas Utilizadas

- **[React JS](https://react.dev/)**: Biblioteca JavaScript para construção da interface de usuário.
- **[Vite](https://vite.dev/)**: Ferramenta de build rápida e moderna para desenvolvimento front-end.
- **[Lucide React](https://lucide.dev/)**: Conjunto de ícones vetoriais modernos e leves.
- **Vanilla CSS (CSS Customizado)**: Folhas de estilo estruturadas do zero para uma estética gamer/cyberpunk premium, com animações fluidas, efeitos de neon (*glow*), *glassmorphism* e suporte 100% responsivo para dispositivos móveis e desktops.

---

## 🚀 Funcionalidades Principais

1. **Dashboard de Ofertas**: Exibe os descontos mais quentes do momento, mostrando o preço normal, preço promocional, porcentagem de desconto e nota da oferta (*Deal Rating*).
2. **Busca Avançada**: Permite pesquisar por títulos de jogos em tempo real (com técnica de *debounce* para otimizar as chamadas de API).
3. **Filtros Personalizados**:
   - Controle de preço máximo via controle deslizante (*slider*).
   - Filtro por lojas específicas (Steam, Epic Store, GOG, etc.).
   - Ordenação dinâmica por: Maior Desconto, Menor Preço, Nota da Oferta e Título (A-Z).
4. **Histórico e Detalhes do Jogo (Modal Premium)**:
   - Menor preço histórico já registrado do jogo e a data em que ocorreu.
   - Notas do **Metacritic** (com link direto) e classificação de avaliações da **Steam**.
   - Comparativo de ofertas em outras lojas para garantir que você está comprando no lugar mais barato.
5. **Wishlist (Lista de Desejos)**: Permite favoritar jogos que ficam salvos de forma persistente usando o `localStorage` do navegador.

---

## 💻 Como Rodar o Projeto Localmente

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

1. **Clonar o Repositório ou Extrair o ZIP** na pasta de sua preferência.
2. Abrir o terminal na pasta do projeto e rodar o comando para instalar as dependências:
   ```bash
   npm install
   ```
3. Iniciar o servidor de desenvolvimento local:
   ```bash
   npm run dev
   ```
4. Abra o navegador no endereço exibido no terminal (geralmente `http://localhost:5173`).

---

## 🐙 Como Subir para o GitHub (Sem a pasta `node_modules`)

O Vite já gera automaticamente o arquivo `.gitignore` que impede a pasta `node_modules` de ser enviada ao GitHub. Siga estes passos no seu terminal:

1. **Inicializar o Git** na pasta do projeto:
   ```bash
   git init
   ```
2. **Adicionar todos os arquivos** ao estágio de preparação:
   ```bash
   git add .
   ```
   *(Observe que a pasta `node_modules` será ignorada automaticamente graças ao arquivo `.gitignore`)*.

3. **Fazer o primeiro commit**:
   ```bash
   git commit -m "feat: first commit - DealHunter React App"
   ```

4. **Criar um novo repositório público no GitHub** (não adicione README, .gitignore ou Licença por lá).

5. **Vincular seu repositório local ao GitHub** e enviar o código:
   ```bash
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
   git push -u origin main
   ```

---

## ⚡ Como Publicar na Vercel (Gratuitamente)

A plataforma **Vercel** possui integração direta e nativa com projetos criados via Vite/React.

### Método 1: Pelo Dashboard da Vercel (Recomendado)
1. Acesse [vercel.com](https://vercel.com/) e faça login (pode usar sua conta do GitHub).
2. Clique em **"Add New"** e depois em **"Project"**.
3. Importe o repositório que você acabou de subir no GitHub.
4. O framework será detectado automaticamente como **Vite**.
5. Não é necessário alterar nenhuma configuração de build ou variáveis de ambiente. Clique em **"Deploy"**.
6. Em menos de 1 minuto seu site estará online com um link público!

### Método 2: Pela Vercel CLI (Via Terminal)
1. Instale a CLI da Vercel globalmente (se não tiver):
   ```bash
   npm install -g vercel
   ```
2. Rode o comando na pasta do projeto para iniciar o deploy:
   ```bash
   vercel
   ```
3. Siga as instruções do terminal (faça login na sua conta, confirme as opções padrões apertando `Enter`).
4. Para realizar o deploy de produção final, rode:
   ```bash
   vercel --prod
   ```

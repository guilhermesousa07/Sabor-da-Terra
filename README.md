# 🍽️ Sabor da Terra

**Sistema web para gerenciamento de restaurante, cardápio digital e pedidos online.**

O Sabor da Terra é uma plataforma desenvolvida para facilitar a administração de um restaurante, permitindo que clientes consultem o cardápio, montem suas marmitas e realizem pedidos pelo WhatsApp.

O sistema também conta com um painel administrativo para gerenciar produtos, preços, publicações e informações do restaurante.

## ✨ Funcionalidades

### 🛒 Para clientes
- Visualização do cardápio digital.
- Consulta de alimentos por categorias.
- Escolha entre marmitas pequenas, médias e grandes.
- Montagem personalizada de marmitas.
- Carrinho de pedidos.
- Finalização de pedidos pelo WhatsApp.
- Visualização de promoções e novidades.
- Acesso às informações de contato do restaurante.

### 🔐 Painel administrativo
- Gerenciamento de produtos e alimentos.
- Cadastro, edição e exclusão de itens.
- Gerenciamento de categorias.
- Configuração dos preços das marmitas.
- Publicação de promoções e comunicados.
- Gerenciamento de informações do restaurante.
- Upload de imagens pelo computador ou celular.
- Pré-visualização de imagens.
- Armazenamento local de imagens.

## 🖥️ Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| Next.js | Framework web |
| React | Interface do usuário |
| TypeScript | Tipagem e segurança |
| Prisma ORM | Gerenciamento do banco de dados |
| MySQL | Banco de dados |
| CSS | Estilização |
| WhatsApp | Recebimento de pedidos |

## 📁 Estrutura do projeto

```text
sabor-da-terra/
├── prisma/
├── public/
│   └── uploads/
├── src/
│   ├── app/
│   │   ├── admin/
│   │   ├── api/
│   │   ├── cardapio/
│   │   └── ...
│   └── lib/
├── .env
├── next.config.ts
├── package.json
└── README.md
```

## ⚙️ Instalação

### 1. Pré-requisitos

- Node.js
- npm
- MySQL ou MariaDB
- XAMPP (opcional)

### 2. Clone o repositório

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta:

```bash
cd sabor-da-terra
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure o banco de dados

Crie um banco de dados MySQL e configure a variável `DATABASE_URL` no arquivo `.env`.

Exemplo:

```env
DATABASE_URL="mysql://root:@localhost:3306/sabor_da_terra"
```

Ajuste usuário, senha, endereço e nome do banco conforme sua instalação.

### 5. Configure o Prisma

Execute:

```bash
npx prisma generate
npx prisma migrate dev
```

### 6. Inicie o projeto

```bash
npm run dev
```

Acesse:

```text
http://localhost:3000
```

## 📱 Acesso pela rede local

Também é possível acessar o sistema pelo celular ou por outros dispositivos conectados à mesma rede.

Execute:

```bash
npm run dev -- --hostname 0.0.0.0
```

Depois, acesse pelo navegador do dispositivo:

```text
http://IP_DO_COMPUTADOR:3000
```

## 🎨 Identidade visual

O projeto utiliza uma identidade visual inspirada na culinária tradicional mineira, com tons de verde, creme e dourado, buscando transmitir uma experiência acolhedora e profissional.

## 📌 Observações

- O banco de dados utilizado é MySQL.
- As imagens enviadas pelo painel administrativo são armazenadas localmente.
- O envio de pedidos é realizado pelo WhatsApp.
- Para produção, configure corretamente as variáveis de ambiente e o armazenamento persistente das imagens.

## 👨‍💻 Desenvolvimento

Projeto desenvolvido para o restaurante **Sabor da Terra**, com foco em praticidade, organização e modernização do atendimento.

---

<p align="center">
  Feito com dedicação para o Sabor da Terra 🌿
</p>

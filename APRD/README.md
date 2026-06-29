# NEXPLAY - Marketplace Gamer Premium

## 🚀 Sobre o Projeto

NEXPLAY é um marketplace gamer completo, moderno e escalável, desenvolvido do zero com tecnologias de ponta.

## 🛠️ Tecnologias Utilizadas

### Frontend
- HTML5
- CSS3
- JavaScript ES2023

### Backend
- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- Redis

### Infraestrutura
- Docker
- Nginx
- PM2

## 📁 Estrutura do Projeto

```
APRD/
├── backend/
│   ├── prisma/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   ├── Dockerfile
│   ├── ecosystem.config.js
│   └── package.json
├── frontend/
│   ├── assets/
│   │   ├── icons/
│   │   └── images/
│   ├── css/
│   ├── js/
│   ├── pages/
│   └── index.html
├── docker/
│   └── nginx/
└── docker-compose.yml
```

## 🏃‍♂️ Como Executar

### Pré-requisitos
- Node.js 20+
- Docker e Docker Compose

### Desenvolvimento

1. Clone o repositório
2. Configure as variáveis de ambiente no arquivo `backend/.env` (use `backend/.env.example` como modelo)
3. Instale as dependências do backend:
   ```bash
   cd backend
   npm install
   npx prisma generate
   ```
4. Execute o banco de dados e Redis com Docker:
   ```bash
   docker-compose up -d postgres redis
   ```
5. Execute as migrações do Prisma:
   ```bash
   cd backend
   npx prisma migrate dev
   ```
6. Inicie o backend:
   ```bash
   cd backend
   npm run dev
   ```
7. Abra o arquivo `frontend/index.html` no navegador

### Produção com Docker

1. Configure as variáveis de ambiente
2. Execute:
   ```bash
   docker-compose up -d
   ```
3. Acesse: http://localhost

## 🎨 Identidade Visual

- **Tema**: Futurista, Gamer, Premium
- **Cores Principais**: Azul Ciano (#00d4ff), Roxo (#7c3aed)
- **Estilo**: Glassmorphism, Gradientes, Animações suaves

## ✨ Funcionalidades (Planejadas)

- [x] Estrutura inicial do projeto
- [ ] Autenticação (Cadastro, Login, 2FA)
- [ ] Perfil de usuário
- [ ] Painel do comprador
- [ ] Painel do vendedor
- [ ] CRUD de produtos
- [ ] Carrinho de compras
- [ ] Checkout com múltiplas formas de pagamento
- [ ] Sistema de avaliações
- [ ] Chat em tempo real
- [ ] Sistema de disputas
- [ ] Programa de fidelidade
- [ ] Dashboard administrativo
- [ ] E muito mais!

## 🔒 Segurança

- JWT com Refresh Token
- Argon2 para hash de senhas
- Helmet para headers de segurança
- Rate Limiting
- Sanitização de inputs
- CORS configurado

## 📄 Licença

MIT

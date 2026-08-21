# API de e-commerce

API restful com login de usuários, pedidos e pagamentos com Stripe, desenvolvida em **Nodejs** com **Express** e **Sequelize**.

## Tecnologias
- **Runtime:** Node.js
- **Framework Web:** Express
- **ORM:** Sequelize (MySQL)
- **Autenticação e Criptografia:** JWT e Bcrypt (hashing de senhas)
- **Ambiente e Auxiliares:** Dotenv, Cors, Nodemon

## Como Executar o Projeto Localmente

### 1. Clonar e Instalar Dependências

```bash
# Instale as dependências com npm (ou yarn)
npm install
```
### 2. Configurar o Banco de Dados (MySQL)

### 3. Configurar as Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto e defina as variáveis de conexão com o banco de dados:

```env
DATABASE_NAME=seu nome_database
DATABASE_USER=seu_usuario_do_mysql
DATABASE_PASSWORD=sua_senha_do_mysql
DATABASE_HOST=127.0.0.1

### 4. Iniciar em Modo de Desenvolvimento

```bash
npm run dev
```

O servidor iniciará na porta `3333`.

## Rotas da API

| Rota              | Método   | Descrição                                            | Corpo da Requisição (JSON)                                                         | Protegida por Token? |
| ----------------- | -------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------- |
| `/users/login`    | `POST`   | Valida credenciais (Compara hash com Bcrypt)         | `{ email, password }`                                                              | Não                  |
| `/payment`        | `POST`   | realiza pagamento via stripe                         | `{ produto, price, currency }`                                                     | Sim                  |
| `/orders`         | `GET`    | busca todos pedidos                                  | N/A                                                                                | Não                  |
| `/orders/:id`     | `GET`    | busca todos pedidos do usuário                       | ` id do usuário}`                                                                  | Sim                  |
| `/orders`         | `POST`   | cria pedido do usuário                               | `{ id, total_amount, status}`                                                      | Sim                  |


## Melhorias
- Migrar para Typescript
- Incluir documentação Swagger e testes com Jest

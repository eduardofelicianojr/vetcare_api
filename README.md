# VetCare API

API RESTful desenvolvida para gerenciamento de atendimentos veterinários, utilizando Node.js, Express, Sequelize e MySQL.

## Tecnologias Utilizadas

* Node.js
* Express
* Sequelize
* MySQL
* JWT
* Swagger
* Helmet
* Dotenv

---

# Funcionalidades

## Usuários

* Cadastro de usuários
* Login com JWT
* Controle de perfis:

  * admin
  * veterinario
  * recepcao

## Pets

* Cadastro de pets
* Listagem de pets
* Busca por ID

## Atendimentos

* Cadastro de atendimento
* Listagem de atendimentos
* Busca de atendimento por ID
* Iniciar atendimento
* Finalizar atendimento

---

# Segurança

* Autenticação JWT
* Autorização por perfil
* Middleware Helmet
* Variáveis de ambiente com dotenv

---

# Cache HTTP

A API utiliza middleware de cache HTTP para otimização de requisições GET.

---

# Documentação Swagger

A documentação pode ser acessada em:

http://localhost:3000/api-docs/

---

# Instalação

## Clonar projeto

```bash
git clone URL_DO_REPOSITORIO
```

## Instalar dependências

```bash
npm install
```

## Configurar .env

```env
DB_NAME=vetcare_api
DB_USER=avaliacao_fullstack
DB_PASS=avaliacao_fullstack
DB_HOST=localhost
DB_PORT=3306

JWT_SECRET=segredo_vetcare

PORT=3000
```

## Executar projeto

```bash
npm start
```

---

# Estrutura do Projeto

```txt
bin/
controller/
docs/
middleware/
model/
public/
routes/
swagger/
views/
```

---

# Rotas Principais

## Usuários

POST /usuarios

POST /usuarios/login

---

## Pets

GET /pets

POST /pets

GET /pets/:id

---

## Atendimentos

GET /atendimentos

POST /atendimentos

GET /atendimentos/:id

PUT /atendimentos/iniciar/:id

PUT /atendimentos/finalizar/:id

---

# Autor

Eduardo Feliciano

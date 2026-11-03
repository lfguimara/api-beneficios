# 🎁 API de Benefícios

Microsserviço que registra os benefícios de cada funcionário. Faz parte de um pequeno sistema de RH: a [API de Funcionários](https://github.com/lfguimara/api-funcionario) chama este serviço sempre que alguém é cadastrado.

## Stack

| Camada | Tecnologia |
|---|---|
| Runtime | Node.js + JavaScript (CommonJS) |
| HTTP | Express 5 |
| Banco | MySQL (`mysql2`) |
| ORM | Sequelize 6 + Sequelize CLI (migrations) |

## Regra de negócio

Todo funcionário recebe o mesmo pacote, com valores definidos no código:

| Benefício | Valor |
|---|---|
| Vale-alimentação | R$ 700,00 |
| Vale-transporte | Sim |
| Plano de saúde | R$ 250,00 |

## Estrutura

```
├── server.js                       # sobe o servidor na porta 3011
├── app.js                          # configura o Express
├── config/
│   ├── database.js                 # conexão usada pela API, lida do .env
│   └── config.json                 # conexão usada pelo Sequelize CLI
├── controller/BeneficioController.js
├── models/Beneficios.js
├── routes/beneficioRoutes.js
└── migrations/                     # cria a tabela Beneficios
```

## Como rodar

**Pré-requisitos:** Node.js e um MySQL rodando.

```bash
npm install
```

Crie o banco e um arquivo `.env` na raiz:

```sql
CREATE DATABASE beneficios;
```

```env
DB_NAME=beneficios
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_HOST=127.0.0.1
```

Este serviço não cria as tabelas sozinho. Coloque os mesmos dados de conexão em `config/config.json` e aplique a migration:

```bash
npx sequelize-cli db:migrate
npm start   # http://localhost:3011
```

## Endpoints

| Método | Rota | Descrição | Sucesso |
|---|---|---|---|
| POST | `/beneficios` | Registra o pacote de benefícios de um funcionário | 201 |
| GET | `/beneficios` | Lista os benefícios | 200 |

```json
POST /beneficios
{
  "funcionarioId": 1
}
```

Só o `funcionarioId` é usado. Os valores vêm da regra de negócio acima.

## Limitações conhecidas

- `GET /beneficios` não responde: a função `listar` é declarada sem os parâmetros `req` e `res`, então a requisição fica sem resposta.
- Quando ocorre um erro, `POST /beneficios` apenas registra no log e não devolve resposta ao cliente.
- Os valores dos benefícios são fixos, sem variar por cargo ou salário.
- O projeto ainda não tem testes automatizados.

## Projetos relacionados

- [API de Funcionários](https://github.com/lfguimara/api-funcionario): chama este serviço a cada cadastro.
- [API de Folha](https://github.com/lfguimara/api-folha): calcula a folha de pagamento.

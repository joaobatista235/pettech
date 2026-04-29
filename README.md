# PetTech API

API REST desenvolvida para aprendizado de boas práticas de back-end com Node.js, TypeScript e Fastify.

---

## O que aprendi neste projeto

### Linguagem e ferramentas

- **TypeScript** — tipagem estática, interfaces para contratos entre camadas, uso de generics em repositórios e tratamento de erros com classes tipadas
- **ESLint + Prettier** — padronização e formatação automática do código, configurados com `eslint-config-standard` e integração entre os dois via `eslint-plugin-prettier`
- **.env.example** — documentar as variáveis de ambiente necessárias sem expor valores reais, facilitando o setup em qualquer máquina
- **.npmrc com `save-exact=true`** — travar as versões exatas das dependências no `package.json`, evitando quebras silenciosas por atualizações automáticas de pacotes

### Frameworks e bibliotecas

- **Fastify** — primeira experiência com o framework: registro de rotas, plugins, hooks de ciclo de vida (`onRequest`), `setErrorHandler` global e integração com JWT via `@fastify/jwt`
- **Zod** — validação de schemas no corpo, query e params das requisições, com geração automática de mensagens de erro estruturadas
- **TypeORM** — mapeamento de entidades para o banco de dados, uso de migrations e relacionamentos entre tabelas
- **bcryptjs** — hash e comparação segura de senhas
- **PostgreSQL com `pg`** — queries SQL diretas para casos onde o ORM não foi utilizado

### Arquitetura

- **Factory pattern** — primeira vez aplicando factories para instanciar use-cases, desacoplando a criação de objetos dos controllers
- **Use-cases** — camada de regra de negócio isolada, cada use-case com responsabilidade única
- **Repository pattern com interfaces** — abstração da camada de dados via interfaces TypeScript, permitindo trocar a implementação (pg puro vs TypeORM) sem alterar os use-cases
- **Global Error Handler** — centralização do tratamento de erros via `setErrorHandler` do Fastify, com um map de erros customizados que roteia cada tipo de erro para o status HTTP correto

---

## Arquitetura da aplicação

```
src/
├── entities/          # Entidades e interfaces de domínio
├── repositories/      # Interfaces dos repositórios + implementações (pg e typeorm)
├── use-cases/         # Regras de negócio + erros customizados + factories
├── http/
│   ├── controllers/   # Handlers das rotas (validação de input + resposta HTTP)
│   └── middlewares/   # Middlewares (ex: validação JWT)
├── lib/               # Conexões com banco de dados
├── utils/             # Utilitários globais (error handler)
└── env/               # Validação e tipagem das variáveis de ambiente
```

### Fluxo de uma requisição

```
Request
  → Middleware (JWT)
    → Controller (valida input com Zod)
      → Use Case (executa a regra de negócio)
        → Repository (acessa o banco de dados)
      ← retorna dado ou lança erro customizado
    ← monta a resposta HTTP
  ← GlobalErrorHandler (captura qualquer erro não tratado)
```

### Vantagens dessa arquitetura

**Separação de responsabilidades** — cada camada tem uma função clara. O controller não sabe como o dado é salvo; o use-case não sabe de HTTP; o repositório não conhece regra de negócio.

**Testabilidade** — como os use-cases dependem de interfaces e não de implementações concretas, é possível injetar repositórios falsos em testes sem tocar no banco de dados.

**Substituibilidade** — o projeto usa dois drivers de banco (`pg` puro e `TypeORM`) em repositórios diferentes. Como ambos implementam a mesma interface, os use-cases funcionam com qualquer um sem alteração.

**Tratamento de erros previsível** — erros de domínio (`ResourceNotFoundError`, `InvalidCredentialsError`) são classes tipadas. O `globalErrorHandler` mapeia cada tipo ao status HTTP correto, mantendo as respostas de erro consistentes em toda a API.

---

## Variáveis de ambiente

Copie `.env.example` para `.env` e preencha os valores:

```bash
cp .env.example .env
```

| Variável | Descrição |
|---|---|
| `PORT` | Porta em que o servidor vai rodar |
| `ENV` | Ambiente (`development` ou `production`) |
| `PGUSER` | Usuário do PostgreSQL |
| `PGHOST` | Host do PostgreSQL |
| `PGDATABASE` | Nome do banco de dados |
| `PGPASSWORD` | Senha do PostgreSQL |
| `PGPORT` | Porta do PostgreSQL |
| `JWT_SECRET` | Chave secreta para assinar os tokens JWT |

## Como rodar

```bash
npm install
npm run start:dev
```

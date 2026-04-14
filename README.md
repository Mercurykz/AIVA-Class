
# LMS Enterprise - Monorepo

## Estrutura

- `apps/web`: Frontend Next.js
- `apps/api`: Backend NestJS
- `packages/ui`: Componentes compartilhados
- `packages/types`: Tipos TypeScript compartilhados
- `packages/config`: Configurações compartilhadas
- `packages/utils`: Utilitários compartilhados

## Como rodar o projeto

1. Instale as dependências na raiz do projeto:
	```bash
	npm install
	```
2. Configure o banco de dados PostgreSQL (pode usar Docker Compose incluso).
3. Rode as migrations e seeds:
	```bash
	cd apps/api
	npx prisma migrate dev
	npm run seed
	```
4. Inicie o backend:
	```bash
	npm run start:dev
	```
5. Inicie o frontend:
	```bash
	cd ../../apps/web
	npm run dev
	```

## Testes

- Para rodar os testes do backend:
  ```bash
  cd apps/api
  npm run test
  ```

## Estrutura dos módulos

- O backend segue arquitetura modular (NestJS): cada domínio em `src/modules/`.
- O frontend segue arquitetura de pastas por domínio em `app/`.

## Scripts úteis

- `npm run seed` (backend): Popula o banco com dados iniciais.
- `npm run build` (web/api): Build dos apps.

## Docker

- Para rodar tudo com Docker Compose:
  ```bash
  docker-compose up --build
  ```

## Observações

- Tipos globais em `packages/types`.
- Configurações compartilhadas em `packages/config`.
- Componentes UI em `packages/ui`.
- Utilitários em `packages/utils`.

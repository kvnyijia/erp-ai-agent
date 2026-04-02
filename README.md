# Atlas ERP MVP

Atlas ERP is a pnpm monorepo ERP demo with a Next.js frontend, an Express + TypeScript backend, Postgres persistence, and an AI-assisted chat flow that uses native model tool/function calling without LangChain or other agent frameworks.

## Stack

- Frontend: Next.js, React, TypeScript, Redux Toolkit, D3.js
- Backend: Node.js, Express, TypeScript
- Database: Postgres
- Tool calling: OpenAI Responses API in real mode, deterministic mock orchestration in mock mode
- Testing: Vitest + React Testing Library

## Workspace layout

- `apps/web`: Next.js frontend with sidebar layout, dashboard, tables, and chat UI
- `apps/api`: Express API, Postgres repository, LLM abstraction, orchestration, and backend tests
- `packages/shared`: shared request/response and domain types
- `apps/api/db`: SQL schema, SQL seed data, and seed runner

## Setup

1. Copy `.env.example` to `.env`.
2. Create a Postgres database named `erp_ai_agent`.
3. Install dependencies:

```bash
pnpm install
```

4. Apply schema and seed data:

```bash
pnpm db:seed
```

5. Start the app:

```bash
pnpm dev
```

The frontend runs on `http://localhost:3000` and the backend runs on `http://localhost:4000`.

## Environment variables

- `POSTGRES_URL`: Postgres connection string
- `API_PORT`: backend port
- `CORS_ORIGIN`: allowed frontend origin
- `LLM_MODE`: `mock` or `real`
- `OPENAI_API_KEY`: required when `LLM_MODE=real`
- `OPENAI_MODEL`: model used in real mode
- `NEXT_PUBLIC_API_BASE_URL`: frontend target for backend API

## Scripts

- `pnpm dev`: run shared type build watch, API dev server, and Next.js dev server
- `pnpm build`: build all workspace packages
- `pnpm lint`: lint frontend, backend, and type package
- `pnpm test`: run frontend and backend unit tests
- `pnpm db:seed`: apply schema and seed data to Postgres

## AI chat flow

The backend orchestration lives in `apps/api/src/services/chatOrchestrator.ts`.

1. The frontend posts typed `ChatRequest` payloads to `POST /api/chat`.
2. The orchestrator asks the configured LLM service for a first turn.
3. In `real` mode, `OpenAiLlmService` uses the native OpenAI Responses API tool-calling interface.
4. If the model emits tool calls, `ToolExecutor` validates arguments and executes Postgres-backed tools.
5. Tool results are sent back to the model for a final answer.
6. The frontend renders the assistant reply in the chat thread.

Available demo tools:

- `getRecentOrders`
- `getCustomerByEmail`
- `getRevenueSummary`

## Key pages

- Dashboard: last-30-day metrics plus a D3 daily revenue chart
- Chat: Redux-backed single-page chat UI with loading state
- Orders: Postgres-backed table
- Customers: Postgres-backed table
- Products, Stock, Shipping, Setting: placeholders for future modules

## Mock mode

Set `LLM_MODE=mock` and leave `OPENAI_API_KEY` empty. The backend still demonstrates orchestration and tool execution locally.

## Real mode

Set:

```bash
LLM_MODE=real
OPENAI_API_KEY=your_api_key
OPENAI_MODEL=gpt-4.1-mini
```

In real mode, the backend uses native OpenAI tool/function calling via the SDK. This implementation follows the current OpenAI documentation for the Responses API tool flow:

- https://platform.openai.com/docs/api-reference/responses
- https://platform.openai.com/docs/guides/function-calling

# DB creation

```bash
docker run --name erp-ai-agent-postgres -e POSTGRES_PASSWORD={YOUR_PASSWORD} -p 5432:5432 -d postgres
```

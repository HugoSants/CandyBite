# CandyBIte (Frontend)

Aplicação frontend (sem backend) de delivery de doces/confeitaria, feita com React + Vite + TypeScript.

## Visão geral

- Catálogo mockado com 30+ doces (imagem, nome, preço, categoria, descrição, avaliação, tempo, tags, destaque)
- Busca, filtros (categoria/preço/tags), ordenação e “carregar mais”
- Página de detalhes em `/doces/:id` com relacionados
- Carrinho com persistência no `localStorage`, resumo e checkout via WhatsApp (link `wa.me`)
- Favoritos com persistência no `localStorage`
- Estados simulados de `loading` (600ms), `empty` e `error`
- UI moderna “doce” (tons pastel), responsiva, com foco visível e acessibilidade básica
- Modo dark opcional (toggle no header)

## Como rodar

```bash
npm install
npm run dev
```

Outros comandos úteis:

```bash
npm run build
npm run preview
npm run lint
npm run format
```

## Rotas

- `/` – Home/landing
- `/catalogo` – Listagem com filtros
- `/doces/:id` – Detalhes
- `/favoritos` – Favoritos
- `/carrinho` – Carrinho/checkout
- `/sobre` – Sobre a confeitaria
- `/contato` – Formulário (simulação)

Dica de simulação (catálogo):

- `/catalogo?estado=erro` – simula erro
- `/catalogo?estado=vazio` – simula vazio

## Estrutura do projeto

- `src/app/` – router, providers e layout
- `src/pages/` – páginas por rota
- `src/components/` – componentes reutilizáveis (Button, Modal, etc.)
- `src/features/` – domínios (catalog, cart, favorites)
- `src/data/` – dataset mockado (doces, categorias, tags)
- `src/hooks/` – hooks reutilizáveis
- `src/utils/` – utilitários (moeda, WhatsApp, catálogo)

## Decisões de UI/arquitetura

- **Tailwind CSS v4** via plugin do Vite (`@tailwindcss/vite`) e tokens no `src/index.css`.
- **Estado global**: Context + hooks (carrinho e favoritos). Carrinho usa `useReducer`.
- **Persistência**: `localStorage` (`candybite:cart`, `candybite:favorites`, `candybite:theme`).
- **Checkout**: geração de mensagem e link do WhatsApp (`wa.me`) com texto `encodeURIComponent`.


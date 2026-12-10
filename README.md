# React E-commerce Store (Vitrine)

Loja virtual de demonstração construída com **React 18, TypeScript e Vite**: catálogo vindo de uma API pública, filtros, busca, ordenação, página de produto, carrinho persistente e checkout com validação que termina em uma confirmação de pedido simulada.

![Screenshot da vitrine](docs/screenshot.png)

## Funcionalidades

- Catálogo de produtos consumindo a [Fake Store API](https://fakestoreapi.com) (sem chave de API), com **fallback para um catálogo local** quando a API falha ou demora (aviso na tela e botão "Tentar novamente").
- Filtro por categoria, busca por texto (ignora acentos e maiúsculas) e ordenação por relevância, preço, nome e avaliação. Os filtros ficam na URL, então a busca pode ser compartilhada.
- Página de detalhes do produto com avaliação, parcelamento e seletor de quantidade.
- Carrinho com adicionar, remover e alterar quantidade, estado global com **Context + useReducer** e persistência em **localStorage**.
- Frete calculado automaticamente (grátis a partir de R$ 299,00).
- Checkout com **React Hook Form + Zod**: validação de CPF (dígitos verificadores), e-mail, telefone, CEP, endereço e, para cartão, número (Luhn), validade e CVV, com máscaras nos campos.
- Confirmação de pedido simulada com número do pedido e resumo.
- Preços em **BRL** (valores da API em dólar convertidos por uma taxa fixa de demonstração) e interface em pt-BR.
- Layout responsivo e acessível: skip link, foco visível, rótulos, `aria-live`, mensagens de erro associadas aos campos e suporte a `prefers-reduced-motion`.

## Stack

- React 18 + TypeScript + Vite
- React Router 6
- React Hook Form + Zod (`@hookform/resolvers`)
- Vitest + Testing Library
- ESLint (typescript-eslint, react-hooks)
- GitHub Actions (lint, testes e build)

## Estrutura de pastas

```
src/
├── components/   # Layout, ProductCard, filtros, carrinho, campos de formulário
├── context/      # CartProvider (useReducer + localStorage) e ProductsProvider
├── data/         # Catálogo local usado como fallback
├── hooks/        # useCart, useProducts, useCatalogFilters
├── pages/        # Home, Produto, Carrinho, Checkout, Confirmação, 404
├── schemas/      # Schema Zod do checkout
├── services/     # Acesso à API com timeout e fallback
├── styles/       # CSS global
├── test/         # Setup e utilitários de teste
├── types/        # Tipos compartilhados
└── utils/        # Formatação, validadores, cálculos do carrinho e filtros
```

## Como rodar

Requer Node.js 20 ou superior.

```bash
npm install
npm run dev      # servidor de desenvolvimento em http://localhost:5173
npm test         # testes unitários e de componentes (Vitest)
npm run lint     # ESLint
npm run build    # build de produção em dist/
npm run preview  # serve o build localmente
```

## Observações

- Projeto apenas para demonstração: nenhum pagamento é processado e nenhum dado do checkout é enviado ou armazenado. Somente o carrinho fica salvo no navegador.
- Para testar o fallback, bloqueie `fakestoreapi.com` ou fique offline: o catálogo local é exibido.

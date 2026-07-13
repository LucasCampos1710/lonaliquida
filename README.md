# Lona Líquida — site institucional + blog (Notion CMS)

Site institucional para a Lona Líquida (impermeabilizantes base etanol),
com catálogo de produtos, calculadora de rendimento, blog publicado por um
painel administrativo que grava direto no Notion, e formulário de contato.

## Stack

- **React Router 7** (modo framework, com SSR) — roteamento, loaders/actions
- **Tailwind CSS v4** — estilos via `@theme` (tokens em `app/app.css`)
- **Zod** — validação de todos os formulários (calculadora, contato, login, posts)
- **@notionhq/client** — o Notion é o CMS do blog (sem banco de dados próprio)
- **TypeScript** em modo estrito

## Estrutura

```
app/
  routes/           páginas e rotas (uma rota = um arquivo)
  components/       componentes de UI compartilhados
  components/ui/    primitivos (Button, Input, Container)
  lib/
    products.ts        catálogo estático de produtos
    calculator.ts       lógica pura da calculadora de rendimento
    notion.server.ts    integração com o Notion (fonte do blog)
    session.server.ts   sessão/autenticação do painel admin
    validations.ts      todos os schemas Zod
```

## Como rodar localmente

```bash
npm install
cp .env.example .env   # preencha as variáveis (veja abaixo)
npm run dev
```

O site abre em `http://localhost:5173`. O painel admin fica em
`/admin` (redireciona para `/admin/login` se não autenticado).

## Configurando o Notion como CMS do blog

1. Crie uma **Internal Integration** em https://www.notion.so/my-integrations
   e copie o token gerado para `NOTION_TOKEN`.
2. Crie um **Database** no Notion (pode ser em qualquer página) com estas
   propriedades, com esse nome e tipo exatos:

   | Propriedade | Tipo      |
   |-------------|-----------|
   | Título      | Título    |
   | Slug        | Texto     |
   | Resumo      | Texto     |
   | Capa        | URL       |
   | Publicado   | Checkbox  |
   | Data        | Data      |

3. Compartilhe o database com a integração criada (`···` → `Connections` →
   selecione a integração).
4. Copie o ID do database (parte da URL entre a última `/` e o `?`) para
   `NOTION_DATABASE_ID`.

O corpo do artigo é salvo como blocos de parágrafo na própria página do
Notion — o admin dashboard cria a página e, se precisar de formatação mais
rica (imagens no corpo, listas, etc.), edite diretamente pelo link "Editar
conteúdo no Notion" que aparece no painel.

## Autenticação do painel admin

Autenticação simples, de um único usuário, via variáveis de ambiente
(`ADMIN_EMAIL` / `ADMIN_PASSWORD`) e sessão em cookie assinado
(`SESSION_SECRET`). Para múltiplos usuários, substitua
`verifyAdminCredentials` em `app/lib/session.server.ts` por uma tabela de
usuários com senha em hash (bcrypt).

## Calculadora de rendimento

A lógica fica isolada em `app/lib/calculator.ts` (sem dependência de UI),
o que facilita testar: dado um produto (rendimento em m²/L e demãos
recomendadas), a área informada e o número de demãos, calcula o total de
litros necessário e sugere a combinação de embalagens com menor sobra.

## Build para produção

```bash
npm run build
npm run start
```

Compatível com qualquer host Node (Vercel, Fly.io, Render, etc.) — ajuste
`react-router.config.ts` conforme o adapter escolhido, se necessário.

# Artes da Mimi

Site institucional simples, elegante e estático em Next.js + React para divulgação de amigurumis artesanais.

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse: `http://localhost:3000`

## Como gerar versão estática

```bash
npm run build
```

O Next.js vai gerar a pasta `out`, pronta para o GitHub Pages.

## Onde alterar contato

Abra `app/page.tsx` e troque:

```ts
const whatsappNumber = "5511960438089";
const instagramUser = "mimiartes2025";
```

Use o número no formato internacional: Brasil `55` + DDD + número.

## Como adicionar novos trabalhos

1. Coloque a imagem nova em `public/images`.
2. Abra `data/products.ts`.
3. Copie um item existente e altere `title`, `category`, `description`, `image` e `alt`.

Exemplo:

```ts
{
  title: "Coelhinha delicada",
  category: "Linha bebê",
  description: "Peça feita sob encomenda em tons suaves.",
  image: "/images/coelhinha.jpeg",
  alt: "Amigurumi de coelhinha artesanal"
}
```

## GitHub Pages

O projeto já está configurado com `output: "export"` no `next.config.mjs` e contém um workflow em `.github/workflows/deploy.yml`.

Passos:

1. Crie um repositório no GitHub.
2. Suba todos os arquivos do projeto.
3. Em **Settings > Pages**, escolha **GitHub Actions** como fonte de deploy.
4. Faça push na branch `main`.

## Domínio customizado

Se usar domínio próprio, configure no GitHub Pages e crie o arquivo `public/CNAME` com o domínio, por exemplo:

```txt
www.artesdamimi.com.br
```

Depois configure o DNS no Registro.br ou provedor do domínio.

## Observação sobre repositório sem domínio próprio

Se o site ficar em `https://usuario.github.io/nome-do-repositorio/`, pode ser necessário configurar `NEXT_PUBLIC_BASE_PATH` com `/nome-do-repositorio` no build.

Para domínio próprio como `www.artesdamimi.com.br`, não precisa mexer nisso.

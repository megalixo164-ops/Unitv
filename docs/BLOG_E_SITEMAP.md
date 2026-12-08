# Como gerenciar artigos do Blog e atualizar o Sitemap automaticamente

O `sitemap.xml`, o `robots.txt` e os metadados estáticos de cada página do blog são gerados **automaticamente** a partir da mesma fonte de dados usada pelo site:

- **Artigos do blog:** `src/data/blogPosts.json`
- **Rotas fixas indexáveis:** `src/data/seoRoutes.json`
- **Gerador automático:** `scripts/generate-seo.mjs` (integrado ao `vite.config.ts`)

Você **nunca** precisa editar `public/sitemap.xml` ou `dist/sitemap.xml` manualmente.

---

## 1. Como adicionar e publicar um novo artigo

1. Salve a imagem de capa otimizada em `public/assets/blog/`:
   - `<slug>-480.webp` (480×270, WebP)
   - `<slug>-960.webp` (960×540, WebP)
   - `<slug>.jpg` (960×540, JPG para fallback e Open Graph)
2. Abra `src/data/blogPosts.json` e adicione um novo objeto ao array seguindo o modelo:

```json
{
  "slug": "meu-novo-artigo",
  "status": "published",
  "noindex": false,
  "redirectTo": null,
  "title": "Título principal do artigo (H1)",
  "seoTitle": "Título SEO exclusivo (até ~60 caracteres)",
  "metaDescription": "Resumo objetivo e informativo para o Google (até ~155 caracteres).",
  "excerpt": "Resumo exibido no cartão da página /blog.",
  "category": "Guia UNITV",
  "publishedAt": "2026-12-15",
  "updatedAt": null,
  "readingTimeMinutes": 5,
  "coverImageWebp480": "/assets/blog/meu-novo-artigo-480.webp",
  "coverImageWebp960": "/assets/blog/meu-novo-artigo-960.webp",
  "coverImageJpg": "/assets/blog/meu-novo-artigo.jpg",
  "coverImageAlt": "Descrição fiel e acessível da imagem de capa",
  "intro": "Parágrafo inicial respondendo diretamente à dúvida do leitor.",
  "sections": [
    {
      "id": "primeira-secao",
      "heading": "Subtítulo H2 da seção",
      "paragraphs": ["Parágrafo 1...", "Parágrafo 2..."],
      "bullets": ["Item opcional 1", "Item opcional 2"],
      "note": "Orientação prática opcional (remova se não usar).",
      "links": [
        {
          "label": "Texto âncora descritivo",
          "href": "/blog/como-funciona-unitv"
        }
      ]
    }
  ],
  "relatedSlugs": ["como-funciona-unitv", "compatibilidade-aplicativos-iptv"]
}
```

3. Faça o build (`npm run build`) ou envie o commit para a Vercel.
   - A página `/blog/meu-novo-artigo` passa a existir automaticamente.
   - O cartão aparece automaticamente em `/blog`.
   - A URL canônica entra automaticamente no `sitemap.xml` com `<lastmod>` igual à data real de publicação.
   - O `<lastmod>` da página `/blog` é recalculado automaticamente com base na data do artigo publicado mais recente.
   - Um HTML estático com `<title>`, `description`, `canonical`, Open Graph, Twitter Card e JSON-LD exclusivos é gerado em `dist/blog/meu-novo-artigo/index.html`.

> Para regenerar apenas o `sitemap.xml` e `robots.txt` manualmente sem rodar o build completo, use:
> `npm run seo:generate`

---

## 2. Como atualizar um artigo existente

- Edite o conteúdo em `src/data/blogPosts.json`.
- **Somente quando houver uma atualização real no conteúdo**, preencha o campo `"updatedAt"` no formato `AAAA-MM-DD` (exemplo: `"updatedAt": "2027-01-10"`).
- O `<lastmod>` no `sitemap.xml` e o `dateModified` no Schema.org `BlogPosting` serão atualizados automaticamente. Se `updatedAt` permanecer `null`, o sistema usa apenas `publishedAt`.

---

## 3. Como despublicar, ocultar (`noindex`), redirecionar ou remover um artigo

| Ação desejada | O que alterar em `src/data/blogPosts.json` | Efeito no site e no `sitemap.xml` |
|---|---|---|
| **Salvar como rascunho / despublicar** | `"status": "draft"` | Removido de `/blog`, retorna 404 na URL e **sai automaticamente** do `sitemap.xml`. |
| **Manter acessível, mas fora do Google** | `"noindex": true` | Recebe `<meta name="robots" content="noindex, follow">` e **sai automaticamente** do `sitemap.xml`. |
| **Redirecionar para outra URL** | `"redirectTo": "/blog/novo-slug"` | Redireciona para o destino, recebe `noindex` e **sai automaticamente** do `sitemap.xml`. |
| **Remover definitivamente** | Apagar o objeto do array JSON | Página e HTML estático removidos no próximo build e URL **retirada automaticamente** do `sitemap.xml`. |

---

## 4. Configuração do domínio de produção (Vercel)

Para que o `sitemap.xml`, `robots.txt`, `canonical`, Open Graph e dados estruturados usem exatamente o seu domínio oficial (sem barra no final):

1. Na Vercel, acesse **Settings → Environment Variables**.
2. Defina:
   - `SITE_URL` = `https://seu-dominio-oficial.com.br`
   - `VITE_SITE_URL` = `https://seu-dominio-oficial.com.br`
   - *(Opcional)* `VITE_GSC_VERIFICATION` = código fornecido pelo Google Search Console (apenas o valor do atributo `content`).
3. Faça um novo deploy para regenerar todos os arquivos com o domínio definitivo.

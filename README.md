# Bite the Seal

Website oficial da Bite the Seal — dupla acústica portuguesa (Jamie e Barras). React 19 + TypeScript + Tailwind CSS v4 + Framer Motion, servido com Vite. Disponível em português (`/`) e inglês (`/en`).

Todas as decisões de marca, tom de voz e estrutura seguem [`src/claude.md`](src/claude.md).

## Desenvolvimento

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção (tsc -b && vite build)
npm run lint      # eslint
```

## Idiomas

O site tem duas rotas: `/` (português, idioma por omissão) e `/en` (inglês). Cada uma renderiza o mesmo `Page`, envolvido num `LocaleProvider` diferente (ver `src/App.tsx`). Todo o texto do site vive em `src/i18n/pt.ts` e `src/i18n/en.ts`, com a forma definida em `src/i18n/types.ts` — os componentes nunca têm strings visíveis embutidas, só chamam `useCopy()`.

O `<head>` (título, descrição, canonical, hreflang) é atualizado em runtime por `src/i18n/useDocumentHead.ts`, já que é uma SPA sem SSR. O `index.html` estático tem os valores em português como fallback antes do JavaScript correr.

**Para adicionar uma terceira língua**: acrescentar o código a `src/types/locale.ts` (`locales`, `localePaths`), criar `src/i18n/<lang>.ts` a implementar `Copy`, registar em `src/i18n/useLocale.ts`, e adicionar a rota em `src/App.tsx`.

**Para editar texto existente**: mudar diretamente em `src/i18n/pt.ts` / `src/i18n/en.ts` — nunca nos componentes.

## Atualizar conteúdo não-textual

Dados que não são texto de marca (factos, não cópia) vivem em `src/data/*.ts`:

| Ficheiro | O que controla |
| --- | --- |
| `src/data/events.ts` | Concertos, jam sessions, festivais e eventos privados. Ordenação, separação futuro/passado e estado vazio são automáticos — basta adicionar um objeto ao array, seguindo o exemplo em comentário no topo do ficheiro. |
| `src/data/gallery.ts` | Fotografias da galeria (id/src/dimensões). Novas fotos: correr `npm run gallery:optimize` (editar a lista de ficheiros no topo do script primeiro) para gerar `.webp` otimizados em `public/gallery`, depois adicionar a entrada aqui **e** o texto alternativo correspondente em `gallery.alts` em ambos os ficheiros de idioma. |
| `src/data/videos.ts` | Vídeos em destaque. Vazio até existir vídeo real (a secção mostra um estado editorial enquanto isso). |
| `src/data/contact.ts` | Telefone, email e redes sociais (iguais nos dois idiomas). |
| `src/data/site-metadata.ts` | URL do site. |

## Antes de publicar

- **Domínio real**: `src/data/site-metadata.ts`, o `index.html` estático e `useDocumentHead.ts` usam `https://bitetheseal.pt` como placeholder — substituir pelo domínio definitivo.
- **Imagem OG**: `public/og-image.jpg` é gerado a partir de uma fotografia real via `npm run` (`node scripts/generate-og-image.mjs`) — atualizar o script se quiserem trocar a foto usada.
- **Vídeo**: a secção de Vídeos mostra um estado "em preparação" enquanto `videos.ts` estiver vazio. Isto é intencional — reflete a regra de nunca usar clips de baixa qualidade só para preencher espaço.
- **Eventos**: a secção de Concertos mostra o estado vazio enquanto `events.ts` não tiver datas públicas.

## Arquitetura

```
src/
  i18n/        # dicionários de conteúdo por idioma (pt.ts, en.ts) + contexto de idioma
  data/        # factos não-textuais (eventos, contactos, galeria) — única fonte de verdade, tipado
  types/       # modelos TypeScript partilhados
  lib/         # lógica pura (ordenação de eventos, formatação, cn())
  components/
    ui/        # primitivas reutilizáveis (Button, Reveal, EventCard, ...)
    layout/    # Header, Footer
    sections/  # uma secção da homepage por ficheiro
  Page.tsx     # composição das secções, usada pelas duas rotas
  App.tsx      # rotas / (pt) e /en
```

A estrutura foi pensada para crescer sem reescrita: novas secções seguem o mesmo padrão (`SectionHeading` + `Reveal` + `useCopy()`), e o site pode evoluir para uma página de imprensa ou rotas adicionais sem alterar esta base. Nota: sendo uma SPA client-rendered (sem SSR/prerendering), os motores de busca que não executam JavaScript só veem o conteúdo em português do `index.html` estático — se isso vier a ser um problema de SEO, a solução é migrar para um framework com SSR (Next.js/Remix) mantendo a mesma estrutura de `src/i18n`.

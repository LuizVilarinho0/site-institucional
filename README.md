# Kairos · site institucional

React + TypeScript (Vite), com Lenis para a rolagem suave.

Paleta (a mesma da logo): Tinta `#16171B` (texto e blocos escuros), Instante `#D9A23F` (o dourado
da gota: botões e destaques) e Papel `#F4EFE6` (fundo da página). Para texto dourado sobre o Papel
usa-se o tom mais fundo `#8A5F12`, que mantém o contraste de leitura. Ritmo: fundo claro e blocos
escuros arredondados que se alternam.
Fontes (Google Fonts, uso comercial livre): Schibsted Grotesk (títulos, números, texto e rótulos). O logo usa Poppins Medium, já convertida em contornos nos arquivos da marca. Animações do topo com GSAP (ScrollTrigger), sincronizado com a rolagem suave (Lenis).

Efeitos: nome gigante com o card da marca que se abre ao rolar, blocos claros com entalhe,
letras que entram uma a uma, botões com texto que rola e parallax. Tudo é desligado
automaticamente para quem usa "reduzir movimento" no sistema.

## Rodar no seu computador

Requer Node.js 18 ou superior.

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

## Gerar a versão de produção

```bash
npm run build
```

Os arquivos finais ficam na pasta `dist/`.

## Onde editar

| O que mudar | Arquivo |
| --- | --- |
| Nome da empresa, CNPJ, e-mail, redes, WhatsApp | `src/data/content.ts` (bloco `company`) |
| Textos, serviços, sócios (com `age`, a idade, opcional), projetos, planos, método, FAQ | `src/data/content.ts` |
| Textos do blog (um novo entra no começo da lista) | `src/data/blog.ts` |
| Depoimentos (a seção só aparece quando houver pelo menos um) | `testimonials` em `src/data/content.ts` |
| Cores, fontes, espaçamentos | `src/styles.css` (bloco `:root` no topo) |
| Efeitos de rolagem | `src/hooks/useScrollFx.ts` e `src/hooks/useSmoothScroll.ts` |
| Capas ilustrativas dos cases | `src/components/CaseCover.tsx` |
| Calculadora de margem | `src/components/MarginCalculator.tsx` |
| Menu | `nav` em `src/data/content.ts` (a lista de serviços sai de `services`) |
| Ordem das seções de cada página | `src/pages/` |
| Título da aba, descrição para o Google, dados estruturados | `index.html` |

## Antes de publicar

- [ ] Conferir os textos do **Kairos CRM** (`kairosCrm` e o case `kairos-crm` em `content.ts`).
- [ ] Preencher `company.cnpj` quando o CNPJ estiver ativo.
- [ ] Revisar os preços dos planos (`pricing` em `content.ts`).
- [ ] Adicionar depoimentos reais, com autorização dos clientes (`testimonials`).
- [ ] Verificar o nome Kairos no INPI (classes 35 e 42), domínio e redes sociais.

## Marca

**Kairos** vem do grego *kairós* (καιρός), o momento oportuno. Os gregos tinham duas palavras
para tempo: *chronos*, o tempo do relógio, e *kairós*, o instante certo de agir. A marca promete
o segundo: agir no preço, no estoque ou na campanha na hora em que os dados pedem.

O logo é a palavra "kairos" em minúsculas, com uma gota dourada no lugar do pingo do "i": a gota
é o instante decisivo. A palavra vai em Tinta sobre fundos claros e em branco sobre fundos escuros;
a gota é sempre dourada.

Arquivos em `public/brand/`, com o texto já convertido em contornos:

| Arquivo | Uso |
| --- | --- |
| `kairos-logo-para-fundo-claro.svg` / `.png` | Logo sobre fundos claros (palavra em Tinta) |
| `kairos-logo-para-fundo-escuro.svg` / `.png` | Logo sobre fundos escuros (palavra em branco) |
| `kairos-logo-mono-preto.svg` | Logo em uma cor só (documentos, carimbos, impressão) |
| `kairos-icone.svg` / `.png` | Ícone quadrado em Tinta com a gota (favicon, avatar, app) |
| `kairos-icone-claro.svg` / `.png` | Ícone quadrado em Papel com a gota |
| `kairos-icone-circulo.svg` / `.png` | Ícone redondo (perfis em redes sociais) |
| `kairos-icone-k.svg` / `.png` | Ícone "k." com a gota no lugar do ponto |
| `kairos-simbolo-gota.svg` / `.png` | Só a gota |
| `previa-kairos.png`, `previa-crm.png`, `previa-awh.png` | Prévia do link no WhatsApp e nas redes (1200 x 630). O WhatsApp corta em quadrado: o conteúdo fica no meio. Ao trocar, use um nome novo e ajuste o `src/lib/seo.ts` e o `index.html`, porque a prévia antiga fica guardada |
| `kairos-og.png` | Prévia antiga, mantida para links já enviados |

O logo foi redesenhado em vetor a partir da arte original: a palavra é Poppins Medium convertida em
contornos e a gota é desenhada com curvas, então as bordas ficam limpas em qualquer tamanho. No site,
os traçados vêm de `src/components/kairosLogoPaths.ts` (os mesmos dos arquivos acima).

## Imagens dos trabalhos

Ficam em `public/img/photos/` e `public/img/cases/`.

- **Prints reais** (marcados com "Print real" no site): telas do Kairos CRM e do kairos AWH.
- **Sites feitos por nós** (`public/img/cases/`): a página inicial inteira, no computador (1400 px de largura) e no
  celular (600 px, ou 480 px se a página for muito longa: o WebP aceita até 16.383 px de altura). Para incluir outro, salve as duas imagens e acrescente um item em `sites`, no `content.ts`.
- **Kairos CRM** (`public/img/crm/`): prints do sistema rodando em modo de demonstração, com a marca Kairos.
  Nomes de empresas prospectadas e telefones foram trocados por fictícios. Cada tela tem a versão grande
  (2000 px) e a `-1000`.
- **Fotos de banco**: domínio público (CC0), encontradas pelo Openverse. Não exigem crédito, mas a
  origem de cada uma está registrada em `public/img/photos/CREDITOS.json`.

Para trocar uma imagem, substitua o arquivo mantendo o nome ou ajuste o caminho em
`src/data/content.ts`.

## Fotos pessoais

As fotos dos sócios ficam em `public/img/equipe/` (800 × 1000, com o fundo trocado por um liso, na cor do site) e aparecem na página inicial e em Sobre nós.
Troque o arquivo mantendo o nome.

## Publicar

Funciona em qualquer hospedagem de site estático:

- **Render** (Static Site): comando de build `npm run build`, pasta de publicação `dist`. Em
  **Redirects/Rewrites**, adicione a regra `/*` → `/index.html` (tipo **Rewrite**).
- **Vercel** ou **Netlify**: importe o repositório. Elas detectam o Vite sozinhas, e a regra de páginas já
  está em `vercel.json` e `public/_redirects`.

Cada página do site é um arquivo próprio, gerado no build. A regra acima só vale para endereços que não
existem, que mostram "Página não encontrada". Nos anúncios, use sempre o endereço com a barra no fim
(`/servicos/seo/`): é o que o Render entrega direto.

Depois, aponte o seu domínio nas configurações da hospedagem.

## SEO

- Títulos e descrições: `src/lib/seo.ts`. O que o Google mostra fica em `SEARCH`, com as palavras que as pessoas
  pesquisam, e pode ser diferente do nome no menu.
- Dados estruturados (serviço, sistema, sócios e caminho da página): `src/lib/schema.ts`.
- `sitemap.xml`, `robots.txt` e `llms.txt` saem do build, no `vite.config.ts`.
- Domínio próprio: mude só a variável `SITE_URL` no Render e publique de novo.

## Anúncios e medição

Tudo desligado até existir pelo menos um código. São variáveis de ambiente no Render (Environment), e não são
senhas: ficam visíveis no código da página. Depois de preencher, publique de novo.

| Variável | De onde vem | Exemplo |
| --- | --- | --- |
| `GA4_ID` | Google Analytics, em Fluxos de dados | `G-ABC123DEF4` |
| `GOOGLE_ADS_ID` | Google Ads, na tag da conversão | `AW-123456789` |
| `GOOGLE_ADS_CONTATO` | Google Ads, rótulo da conversão "Contato" (o que vem depois da `/`) | `AbC-D_efG-h12_34-567` |
| `META_PIXEL_ID` | Meta, no Gerenciador de Eventos | `123456789012345` |

Com um código, o site passa a mostrar o aviso de cookies, e a Política de Privacidade muda junto. Nada do Google
nem da Meta é baixado antes do "Aceitar" (`src/lib/tracking.ts` e `src/components/Consent.tsx`).

O que é medido, além das páginas vistas:

| Ação | Google Analytics | Google Ads | Meta |
| --- | --- | --- | --- |
| Clique no WhatsApp ou no e-mail | `generate_lead` | conversão de contato | `Contact` |
| Formulário enviado | `generate_lead` | conversão de contato | `Lead` |
| Abrir a demonstração do CRM | `abrir_demonstracao` | | |

Nos links dos anúncios, use `?utm_source=google&utm_campaign=nome-da-campanha`. A mensagem do WhatsApp chega
com "(Anúncio: google, nome-da-campanha)" no fim, mesmo de quem recusou os cookies: dá para saber qual anúncio
virou venda, e não só clique.

## Páginas

| Endereço | Conteúdo |
|---|---|
| `/` | Página inicial |
| `/sobre/` | Sócios, significado do nome e princípios |
| `/servicos/` | Todos os serviços, planos, calculadora e método |
| `/projetos/` | Sistemas próprios, sites (`sites` no `content.ts`, sem página própria) e a experiência anterior (`before` no case) |
| `/blog/` e `/blog/<slug>/` | Textos do blog |
| `/contato/` | WhatsApp, e-mail, formulário e perguntas frequentes |
| `/servicos/<slug>` | Um serviço (slug em `services`, no `content.ts`) |
| `/trabalhos/<slug>` | Um trabalho (slug em `cases`, no `content.ts`) |
| `/trabalhos/kairos-crm` | Kairos CRM: tour pelas telas, claro e escuro, celular e módulos (`product` no case) |

Um serviço novo precisa do item em `src/data/content.ts` e de uma página em `src/pages/servicos/`, ligada em
`src/pages/ServicePage.tsx`. Um trabalho novo segue o mesmo caminho, em `src/pages/trabalhos/`.

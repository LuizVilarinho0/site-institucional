# Kairos · site institucional

React + TypeScript (Vite), com Lenis para a rolagem suave.

Paleta: Ink `#0B0F14` (texto e blocos escuros), Navy `#0B1A5C` (profundidade), Royal `#2F5BFF`
(destaque principal), Lime `#D4F53C` (botões de ação sobre fundo escuro) e branco, com o fundo da página
em `#F3F5FC`. Ritmo: fundo claro e blocos escuros arredondados que se alternam.
Fontes (Google Fonts, uso comercial livre): Schibsted Grotesk (títulos, números e texto) e IBM Plex Mono (rótulos). O logo usa Anton, já convertida em contornos nos arquivos da marca. Animações do topo com GSAP (ScrollTrigger), sincronizado com a rolagem suave (Lenis).

Efeitos: nome gigante com o card da marca que se abre ao rolar, blocos claros com entalhe,
letras que entram uma a uma, botões com texto que rola, lista de clientes com prévia que segue o
cursor, carrossel de cases arrastável com modal de detalhes e parallax. Tudo é desligado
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
| Textos, clientes, serviços, cases, planos e preços, método, FAQ | `src/data/content.ts` |
| Depoimentos (a seção só aparece quando houver pelo menos um) | `testimonials` em `src/data/content.ts` |
| Cores, fontes, espaçamentos | `src/styles.css` (bloco `:root` no topo) |
| Efeitos de rolagem | `src/hooks/useScrollFx.ts` e `src/hooks/useSmoothScroll.ts` |
| Capas ilustrativas dos cases | `src/components/CaseCover.tsx` |
| Calculadora de margem | `src/components/MarginCalculator.tsx` |
| Ordem das seções | `src/App.tsx` |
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

O símbolo é um "K" desenhado como ampulheta: as barras de cima e de baixo, a haste e o braço
formam a moldura, e a areia caindo dentro do vidro marca o tempo. A areia leva a cor de
destaque: Lime sobre fundo escuro, Royal sobre fundo claro.

Arquivos em `public/brand/`, com o texto já convertido em contornos:

| Arquivo | Uso |
| --- | --- |
| `kairos-icone.svg` / `.png` | Ícone quadrado escuro (favicon, avatar, app) |
| `kairos-icone-claro.svg` / `.png` | Ícone quadrado claro |
| `kairos-simbolo-para-fundo-escuro.svg` / `.png` | Só a ampulheta-K, sobre fundos escuros |
| `kairos-simbolo-para-fundo-claro.svg` / `.png` | Só a ampulheta-K, sobre fundos claros |
| `kairos-simbolo-mono-preto.svg` | Ampulheta-K em uma cor só |
| `kairos-logo-para-fundo-escuro.svg` / `.png` | Logo horizontal sobre fundos escuros |
| `kairos-logo-para-fundo-claro.svg` / `.png` | Logo horizontal sobre fundos claros |
| `kairos-logo-mono-preto.svg` | Logo em uma cor só (documentos, carimbos, impressão) |
| `kairos-og.png` | Imagem de compartilhamento em redes e WhatsApp (1200 x 630) |

O símbolo foi redesenhado com formas geométricas a partir do desenho original (mesmas proporções),
então as bordas ficam limpas em qualquer tamanho. O nome "KAIROS" usa Anton em maiúsculas com
espaçamento de 12%, já convertida em contornos. No site, o símbolo vem de
`src/components/kairosMarkPaths.ts`(os mesmos traçados dos arquivos acima).

## Imagens dos trabalhos

Ficam em `public/img/photos/` e `public/img/cases/`.

- **Prints reais** (marcados com "Print real" no site): site da Nobre Brasil, site da Rô Vilari
  e a tela do SafeBus (tirada do vídeo de demonstração no YouTube).
- **Kairos CRM** (`public/img/crm/`): prints do sistema rodando em modo de demonstração, com a marca Kairos.
  Nomes de empresas prospectadas e telefones foram trocados por fictícios. Cada tela tem a versão grande
  (2000 px) e a `-1000`.
- **Fotos de banco**: domínio público (CC0), encontradas pelo Openverse. Não exigem crédito, mas a
  origem de cada uma está registrada em `public/img/photos/CREDITOS.json`.

Para trocar uma imagem, substitua o arquivo mantendo o nome ou ajuste o caminho em
`src/data/content.ts`.

## Fotos pessoais

O site não usa foto pessoal no momento. As versões tratadas da foto do fundador ficam em
`fotos/`, fora da pasta `public/`, então não são publicadas.

## Publicar

Funciona em qualquer hospedagem de site estático:

- **Render** (Static Site): comando de build `npm run build`, pasta de publicação `dist`. Em
  **Redirects/Rewrites**, adicione a regra `/*` → `/index.html` (tipo **Rewrite**).
- **Vercel** ou **Netlify**: importe o repositório. Elas detectam o Vite sozinhas, e a regra de páginas já
  está em `vercel.json` e `public/_redirects`.

O site tem páginas próprias (`/servicos/...` e `/trabalhos/...`). A regra acima faz quem abre um desses
endereços direto, ou atualiza a página, receber o site em vez de um erro 404.

Depois, aponte o seu domínio nas configurações da hospedagem.

## Páginas

| Endereço | Conteúdo |
|---|---|
| `/` | Página inicial |
| `/servicos/<slug>` | Um serviço (slug em `services`, no `content.ts`) |
| `/trabalhos/<slug>` | Um trabalho (slug em `cases`, no `content.ts`) |
| `/trabalhos/kairos-crm` | Kairos CRM: tour pelas telas, claro e escuro, celular e módulos (`product` no case) |

Clicar num serviço ou trabalho abre a prévia; o botão **Saiba mais** leva à página completa. Para criar uma
página nova, basta adicionar o item em `src/data/content.ts`.

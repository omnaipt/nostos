# Sprint 08: o Rest em rest.nostos.pt e a ponte nas páginas dos clientes

Projeto: Nostos Rest | Repo: `omnaipt/nostos` | Data: 2026-12-28
Estado: feito em código; executado diretamente (sem sprint-runner: sessão na nuvem, sem o PC ligado)

## Objetivo

nostos.pt fica só com a marca; o Rest passa a viver em rest.nostos.pt, como o Pulse e o Corps. As páginas que o cliente do restaurante vê (reservas, menu, take-away) ganham a ponte.

## Decisões (David, 28-12-2026)

- Tudo o que é do Rest passa para rest.nostos.pt, incluindo reservas, menu e take-away; os endereços antigos em nostos.pt redirecionam (os QR já impressos continuam a funcionar).
- Novo aspeto também nas páginas dos clientes e em /rest (esta já estava na ponte desde 27-12).
- "Sistema global" = desenho visual comum: uma fonte única em `desenho/`.
- Lançamento: por agora só a lista do que falta.

## Itens

### 1. Domínio
- [x] `lib/dominios.ts`: lado por host (marca, rest, ambos nas pré-visualizações) e destino certo de cada caminho; 6 testes.
- [x] `vercel.json`: em nostos.pt as rotas da aplicação vão para rest.nostos.pt; em rest.nostos.pt as páginas do site vão para nostos.pt. 307 por agora (passar a 308 depois de uma semana sem problemas).
- [x] Na SPA: `GuardaDominio` para a navegação interna; em rest.nostos.pt a raiz abre o Início (ou a entrada).
- [x] Ligações partilhadas (QR, reservas, menu, take-away, convites, reposição de palavra-passe) sempre com rest.nostos.pt em produção.
- [x] "Entrar" em nostos.pt/rest e o menu de exemplo apontam para rest.nostos.pt.
- [x] Edge functions: `send-invite-email` (origem por omissão) e `pedido-rest` (CORS) conhecem rest.nostos.pt.
- [x] Domínio rest.nostos.pt ligado ao projeto `nostos` no Vercel.
- [ ] Supabase Auth (projeto stoa): acrescentar `https://rest.nostos.pt/**` aos Redirect URLs e passar o Site URL para `https://rest.nostos.pt`. Sem isto, a reposição de palavra-passe e os convites caem em nostos.pt.

### 2. A ponte nas páginas dos clientes
- [x] `.ponte-publica`: Host Grotesk, raios 12/16, chips sem pílula (10 px), 44 px de toque no telemóvel. As cores continuam a ser as do tema do restaurante.
- [x] Tema por omissão ("costeiro" na base de dados) com as cores da ponte: fundo #ECEFF0, tinta, vinho #7A2E3A. A terracota de julho sai.
- [x] Sem maiúsculas espaçadas por baixo do nome do restaurante.
- [x] Assinatura no rodapé com o n em ponte, com ligação a nostos.pt/rest.

### 3. Desenho comum
- [x] `desenho/` com `nostos-tokens.css`, `nostos-ponte.css`, README (regras da ponte, cores, onde está cada produto) e `verificar.mjs`.
- [x] Teste no Rest que obriga a cópia a ser igual à fonte.

## Fora de scope
- Folhas de impressão, emails transacionais, modo escuro do Rest.
- Achados 15 a 17 da bateria de novembro (lista de lançamento).

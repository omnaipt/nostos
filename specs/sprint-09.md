# Sprint 09: a barra comum e os menus do Rest

Aprovado pelo David: os 8 menus a 29-12-2026, 11:15; a barra a 29-12, 16:29; o arranque a 30-12, 11:11. Ramo `sprint/09-barra`, a partir de f9694ac. **Produção só com novo sim dele.**

Segue `Claude_memory/decisoes/2026-12-29-nostos-modelo-de-navegacao.md`, secções 2, 3 (Rest) e 5.

## Decisões

- **D1, a barra:** `desenho/` passa a ter `nostos-barra.css`, igual byte a byte à da Urbs e à do Pulse. O Rest copia-a, com `nostos-tokens.css` (que lhe faltava), e o teste obriga as cópias a serem iguais. O que for próprio do Rest vai em `src/barra-rest.css`.
- **D2, os menus**, por esta ordem:

| Menu | Rota | Separadores | Quem vê (como hoje) |
|---|---|---|---|
| Hoje | `/inicio` | | Dono, gestor |
| Reservas | `/disponibilidade` | | Dono, gestor |
| Balcão | `/balcao` | | Dono, gestor, balcão |
| Clientes | `/clientes` | | Dono, gestor, balcão |
| Ementa | `/ementa` | | Dono, gestor, cozinha |
| Despensa | `/despensa` | Despensa, Entradas, Inventário | Dono, gestor, cozinha |
| HACCP | `/haccp` | Os que já tem | Todos |
| Resultados | `/margens` | Margens, Estatísticas, Fecho do dia | Dono, gestor |

- **D3, linha 1:** a casa com a Nostos a assinar, pesquisa, "Nova reserva", Ajuda e menu da pessoa (A minha conta, Definições para quem já as vê, Sair).
- **D4, as rotas não mudam.** Novas: `/pesquisa`, `/ajuda` e `/conta`, em rest.nostos.pt.
- **D5, pesquisa:** só no que a pessoa já pode abrir: clientes, próximas reservas, pratos e ingredientes. O consultor não tem nada para pesquisar e não vê a caixa.
- **D6, Nova reserva:** no ecrã de Reservas ou, para o perfil Balcão, no Balcão. Cozinha e consultor não criam reservas e não veem o botão.
- **D7, Definições** sai da barra. "A minha conta" é para todos e fica fora de `/definicoes`, para nenhum perfil passar a ver mais do que via.
- **D8, os botões "Voltar"** das páginas que são menus ou separadores saem: a barra faz isso. O de Clientes levava o perfil Balcão a um ecrã que ele não pode abrir.

## Itens
- [x] Barra, menus e separadores iguais aos da Urbs e do Pulse, a 360 e a 1280 px
- [x] Cada perfil vê exatamente os ecrãs que via (teste por perfil)
- [x] Pesquisa, Nova reserva, A minha conta
- [x] Ajuda escrita para cada ecrã do menu, em painel e em guia
- [x] Nada desliza para o lado a 360 px; alvos de 44 px; Escape e foco
- [x] Ensaio de ecrãs com dados inventados, sem rede nem base real

## Fora de scope
O conteúdo dos ecrãs, a base, as permissões da base, o modo escuro e o tratamento por você que ainda há nos ecrãs.

## Blockers e notas
- **Corrigido de caminho**, por fazer parte dos critérios: na Ementa, a 360 px, os botões de editar e apagar um prato ficavam fora do ecrã (528 px de página).
- Fora da aplicação, os cantos dos tokens não contam (`barra-rest.css`): sem isso, a página de reservas dos clientes mudava. Comparadas 11 páginas públicas antes e depois, a 360 e 1280 px: iguais ponto a ponto, exceto a letra dos campos no telemóvel (16 px, para o iPhone não aumentar a página).
- Nota: se a leitura do perfil falhar, a aplicação assume o dono (`use-member-role.ts`, decisão anterior). Quem trava é a base. Convém rever antes de vender.
- Nota: a cozinha vê na Despensa a ligação "importar SAF-T", que não pode abrir. Já era assim.
- Nota: os ecrãs ainda tratam por você em mais de cem textos; a ajuda nova trata por tu, como pede o manual da marca para o Rest.
- Por ver com dados reais.

## Evidência (30-12-2026)
- `pnpm typecheck`, `pnpm test` (311) e `pnpm build` passam.
- `pnpm --filter @stoa/web ecras`: 269 verificações nos cinco perfis, a 360 e 1280 px, sem falhas. Corre também no GitHub (`ecras.yml`).

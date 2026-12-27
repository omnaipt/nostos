# Sprint 07: a ponte (só a aplicação)

Aberto a 27-12-2026. Pedido do David: levar aos outros produtos Nostos o que ficou decidido para a marca e para o Pulse. Nada vai para produção sem o David aprovar.

**Regra do ecrã:** à esquerda o registo como estava (o que havia), à direita o que ele quer dizer hoje.

## Itens
- [x] 1. `nostos-ponte.css` igual ao do Pulse, ligado por `usePonte()` só nos ecrãs da aplicação. As cores com nome do Tailwind passam a ler tokens, com o valor antigo por omissão.
- [x] 2. Marca: logótipo com o n em ponte nas entradas e na barra. Host Grotesk e IBM Plex Mono servidas pela própria aplicação.
- [x] 3. Início: a ponte abre o dia. Ordem: reservas por confirmar, alertas HACCP, faltas na despensa, pratos abaixo do alvo. Se uma leitura falhar, não aparece: nunca diz "nada à espera" sem ter lido tudo.
- [x] 4. Barra clara, sem pílulas; etiquetas e botões com os cantos do sistema.
- [x] 5. Telemóvel: 360 px sem deslocamento da página, botões de 44 px.
- [x] 6. Entrada: a ajuda dizia "Mínimo 8 caracteres" e a regra é 10. Corrigido o texto.

## Fora deste sprint
- Site (`/`, `/rest`, `/urbs`, `/pulse`, `/corps`), reservas, menu público, take-away, folhas de impressão, migrações, funções e autenticação.
- `public/favicon.svg`: é comum ao site, muda com ele.
- Modo escuro: o Rest não tem.

## Verificação
27-12-2026, com respostas inventadas no lugar da base:
- 9 páginas públicas a 390 e 1280 px, comparadas ponto por ponto com a versão anterior: 18 em 18 iguais.
- 13 ecrãs da aplicação a 360, 390 e 1280 px: sem deslocamento lateral nem erros de página.
- Exceção nos 44 px: um botão pequeno em Definições, no telemóvel.
- 274 testes a passar (6 novos), tipos e build sem erros. O repositório não tem script `lint`.
- Não verificado: dados reais, fotografias HACCP e registo sem rede.

## Blockers
- Nenhum.

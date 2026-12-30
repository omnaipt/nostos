# Desenho comum Nostos

Fonte única do aspeto dos produtos Nostos (Rest, Urbs, Pulse, Corps). Atualizado a 28-12-2026.

Cada produto tem a sua cópia destes ficheiros, **igual byte a byte**. Muda-se aqui primeiro e copia-se depois para
os quatro repositórios no mesmo dia. Nenhum produto edita a sua cópia.

| Ficheiro | O que tem | Cópias |
|---|---|---|
| `nostos-tokens.css` | Base de 13-11-2026: palavra, acentos por produto, estados, escala, superfícies `site` e `produto` | `pulse/app`, `nostos-urbs/app`, `previnsa-brigadas/src/app` |
| `nostos-ponte.css` | "A ponte" (27-12-2026): letras, raios, cores *havia* e *agora*, peça da ponte. Só atua com `[data-ponte]` | as três acima e `nostos/apps/web/src` |
| `nostos-barra.css` | A barra comum (29-12-2026): duas linhas, menus em baixo no telemóvel, menu da pessoa, painel de ajuda | `pulse/app`, `nostos-urbs/app`, `nostos/apps/web/src` (sprint 09). No Corps ainda falta |

Verificar uma cópia contra esta fonte (em qualquer repositório, com Node 20 ou mais):

```
node verificar.mjs app/nostos-ponte.css app/nostos-tokens.css app/nostos-barra.css
```

O script descarrega os ficheiros daqui (ramo `main` do repositório `omnaipt/nostos`) e diz se cada cópia é igual.
No Rest, o teste `desenho.test.ts` faz o mesmo sem rede, porque a fonte está no próprio repositório.

## A ponte em seis regras

1. **O que havia e o que podes fazer com isso.** Cada produto tem duas cores: `--havia` (a cor que já tinha, sóbria)
   e `--agora` (a mesma cor, viva). A viva só aparece onde há algo para fazer.
2. **Letras.** Host Grotesk em todo o texto e títulos; IBM Plex Mono só para o registo original (o que veio de fora,
   tal como veio: uma linha de fatura, uma mensagem, um SAF-T). O original nunca é reescrito. Números tabulares.
3. **Geometria.** Ponte 20 px, cartões 16 px, botões, campos e avisos 12 px, etiquetas 10 px. Nunca pílulas.
   Sem sombras. No telemóvel, tudo o que se toca tem pelo menos 44 px.
4. **Superfícies.** Claro (`site`): fundo #ECEFF0, cartões brancos, texto em tinta #0D2320. Escuro (`produto`):
   fundo #0B1413. O creme de novembro (#F7F2E8) fica só nas páginas que ainda não passaram.
5. **Logótipo.** "nostos" com o n em ponte (ângulo à esquerda em `--havia`, curva à direita em `--agora`) e o nome
   do produto. Abaixo de 26 px de altura do n, a curva usa `--agora-media`. O meandro deixou de existir, também como friso.
6. **Estados com texto.** Ok, aviso e erro levam sempre palavra além da cor (o laranja do Corps fica entre os dois).

| Produto | `--havia` | `--agora` | `--agora-media` |
|---|---|---|---|
| Rest | #7A2E3A | #FF8FA3 | #D9486A |
| Urbs | #1B4F9C | #7DB0FF | #2F7DEB |
| Pulse | #16403C | #2EE6A6 | #0E9F6E |
| Corps (`fire` no código) | #8A3000 | #FF9A4D | #E0610F |

## Onde cada produto está

| Produto | Aplicação | Páginas públicas |
|---|---|---|
| Rest | ponte (sprint 07, 27-12) | reservas, menu e take-away com a ponte (sprint 08, 28-12); as cores vêm do tema do restaurante |
| Pulse | ponte no núcleo (sprints 39 a 41) | ecrãs atuais da JMSoares ainda no aspeto de novembro |
| Urbs | ponte em todas as páginas (`data-ponte` no `<body>`) | idem |
| Corps | ponte em todas as páginas (`data-ponte` no `<body>`) | idem |
| nostos.pt | ponte (27-12) | |

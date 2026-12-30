// Ajuda de cada ecrã: para que serve, como se faz e a que ter atenção. Escrita a partir do que o ecrã faz hoje; ao mudar
// um ecrã, muda-se aqui. A chave é a rota.
import { menusDe, veDefinicoes, type MemberRole } from "@/lib/roles";

export interface AjudaEcra {
  titulo: string;
  serve: string;
  tarefas: { titulo: string; passos: string[] }[];
  atencao: string[];
}

export const AJUDA: Record<string, AjudaEcra> = {
  "/inicio": {
    titulo: "Hoje",
    serve: "Mostra o que está à espera na casa, o que pede atenção no HACCP e na despensa, e os números da semana.",
    tarefas: [
      { titulo: "Tratar do que está à espera", passos: ["Lê o que aparece em grande.", "Carrega no botão que está por baixo: leva-te ao ecrã certo."] },
      { titulo: "Partilhar as ligações da casa", passos: ["Copia a ligação das reservas, do menu ou do take-away.", "Manda-a ao cliente ou põe-na nas redes sociais."] },
    ],
    atencao: ["As margens só contam os pratos com a ficha técnica completa."],
  },
  "/disponibilidade": {
    titulo: "Reservas",
    serve: "Mostra as mesas de um turno, com quem as ocupa, e as reservas que ainda não têm mesa.",
    tarefas: [
      { titulo: "Ver um dia", passos: ["Anda para trás ou para a frente com as setas, ou escolhe a data.", "Escolhe o turno."] },
      { titulo: "Criar uma reserva", passos: ["Carrega em Nova reserva.", "Escreve o telefone: se o cliente já cá veio, o nome aparece sozinho.", "Escolhe a data, o turno e as pessoas. A mesa pode ficar para depois.", "Guarda."] },
      { titulo: "Dar mesa a quem ainda não tem", passos: ["Procura a reserva em Por atribuir.", "Carrega para atribuir e escolhe uma mesa livre."] },
    ],
    atencao: ["Uma mesa só leva uma reserva por turno.", "Os turnos e as mesas criam-se em Definições, Serviço.", "Ao criar ou confirmar uma reserva, o cliente recebe uma mensagem, se houver email ou telefone."],
  },
  "/balcao": {
    titulo: "Balcão",
    serve: "É o ecrã para ter aberto durante o serviço: as reservas de hoje, por hora, e as encomendas para levar.",
    tarefas: [
      { titulo: "Receber quem chega", passos: ["Procura a reserva no turno.", "Carrega em Sentada quando a mesa ficar ocupada, ou em Faltou se não vierem."] },
      { titulo: "Tratar de uma encomenda", passos: ["Abre Take-away.", "Avança a encomenda à medida que fica Pronta e é Entregue.", "Se não a puderes fazer, carrega em Recusar e escreve o motivo."] },
      { titulo: "Registar quem telefona", passos: ["Carrega em Nova reserva e preenche."] },
    ],
    atencao: ["O ecrã atualiza-se sozinho.", "O motivo de uma recusa fica no registo. O cliente não o vê.", "As encomendas pagam-se ao levantar."],
  },
  "/clientes": {
    titulo: "Clientes",
    serve: "Guarda quem já reservou, com o contacto, as notas e as reservas anteriores.",
    tarefas: [
      { titulo: "Encontrar um cliente", passos: ["Escreve o nome ou o telefone.", "Carrega na linha para abrires a ficha."] },
      { titulo: "Deixar uma nota", passos: ["Abre a ficha.", "Escreve em Notas do cliente, por exemplo uma alergia ou a mesa preferida.", "Carrega em Guardar notas."] },
    ],
    atencao: ["As fichas criam-se sozinhas quando se regista uma reserva com telefone.", "As notas são da pessoa e aparecem em todas as reservas dela."],
  },
  "/ementa": {
    titulo: "Ementa",
    serve: "É a ementa que o cliente vê, com os pratos, os pratos do dia, as fichas técnicas e o código QR das mesas.",
    tarefas: [
      { titulo: "Pôr os pratos de hoje", passos: ["Em Pratos de hoje, escreve o nome, o preço e a categoria.", "Carrega em Guardar prato de hoje. Se forem os de ontem, usa Duplicar os de ontem."] },
      { titulo: "Trazer a ementa que já tens", passos: ["Em Importar por foto ou PDF, junta as fotografias ou o PDF.", "Revê o que foi lido antes de publicar."] },
      { titulo: "Fazer a ficha de um prato", passos: ["Abre a ficha técnica do prato.", "Gera um rascunho com IA ou junta os ingredientes à mão.", "Liga cada ingrediente à despensa e guarda."] },
      { titulo: "Pôr o QR nas mesas", passos: ["Carrega em Descarregar QR e imprime."] },
    ],
    atencao: ["O que a IA escreve é um rascunho: confirma as quantidades antes de validares.", "Os alergénios sugeridos têm de ser confirmados por quem cozinha.", "Um prato sem tradução validada aparece em português ao cliente estrangeiro."],
  },
  "/despensa": {
    titulo: "Despensa",
    serve: "Diz o que há de cada ingrediente, o que está abaixo do mínimo e para onde foi.",
    tarefas: [
      { titulo: "Ver o que falta comprar", passos: ["Vê os ingredientes marcados com repor."] },
      { titulo: "Registar uma quebra", passos: ["Abre o ingrediente.", "Em Registar quebra/ajuste, escreve a quantidade e uma nota."] },
      { titulo: "Registar a refeição do pessoal ou uma oferta", passos: ["Carrega em Registar consumo interno.", "Escolhe o prato ou o ingrediente, a quantidade e o motivo.", "Confirma o que vai sair."] },
    ],
    atencao: ["O saldo sobe com as Entradas e desce com o Fecho do dia.", "O que sai por uma ficha por validar é uma estimativa.", "O mínimo de cada ingrediente define-se na ficha dele."],
  },
  "/entradas": {
    titulo: "Despensa, Entradas",
    serve: "Regista as faturas dos fornecedores. O saldo e o custo médio atualizam-se sozinhos.",
    tarefas: [
      { titulo: "Registar uma fatura", passos: ["Fotografa a fatura ou preenche o fornecedor e o número.", "Confere cada linha: o ingrediente, a quantidade e o preço sem IVA.", "Carrega em Registar entrada."] },
    ],
    atencao: ["A leitura da fotografia pode falhar: confirma sempre os números.", "A validade proposta é uma estimativa. Vale a do rótulo.", "Os preços são sem IVA."],
  },
  "/inventario": {
    titulo: "Despensa, Inventário",
    serve: "Acerta o saldo da despensa com o que contaste à mão.",
    tarefas: [{ titulo: "Fazer uma contagem", passos: ["Escreve o que contaste em cada ingrediente.", "Deixa em branco o que não contaste.", "Carrega em Aplicar inventário e vê os maiores desvios."] }],
    atencao: ["Só as linhas preenchidas são acertadas.", "Se não houver nada de um ingrediente, escreve 0."],
  },
  "/haccp": {
    titulo: "HACCP",
    serve: "Mostra as verificações de cada turno e o que ficou por registar ou fora dos limites.",
    tarefas: [
      { titulo: "Registar temperaturas", passos: ["Carrega em Registar temperaturas no turno que está a decorrer.", "Escreve o valor de cada equipamento.", "Se um valor sair dos limites, regista o que fizeste."] },
      { titulo: "Preparar uma inspeção", passos: ["Carrega em Dossiê e escolhe o período.", "Carrega em Gerar dossiê e guarda em PDF."] },
    ],
    atencao: ["Regista no momento em que medes. Muitos registos seguidos parecem preenchidos depois.", "Sem rede, o registo fica guardado no equipamento e segue quando ela voltar.", "O consultor só consulta e verifica."],
  },
  "/haccp/recepcao": {
    titulo: "HACCP, Receção",
    serve: "Regista a mercadoria que chega: a temperatura, a validade e a embalagem.",
    tarefas: [
      { titulo: "Receber uma entrega", passos: ["Escolhe o fornecedor.", "Escreve a temperatura, se se aplicar, e confirma a validade e a embalagem.", "Regista."] },
      { titulo: "Recusar uma entrega", passos: ["Escolhe a causa da recusa e escreve a quantidade.", "Carrega em Registar recusa."] },
    ],
    atencao: ["Uma receção que não está conforme pede uma não conformidade.", "Isto não mexe na despensa: o que entra regista-se em Entradas."],
  },
  "/haccp/nc": {
    titulo: "HACCP, Não conformidades",
    serve: "Junta o que correu mal, o que se fez e se resultou.",
    tarefas: [
      { titulo: "Registar uma", passos: ["Carrega em Registar manualmente.", "Escreve o que aconteceu, a ação imediata e o destino do produto."] },
      { titulo: "Verificar se resultou", passos: ["Abre a não conformidade.", "Diz se a ação foi eficaz e carrega em Registar verificação."] },
    ],
    atencao: ["Quem verifica tem de ser outra pessoa que não quem registou."],
  },
  "/haccp/pontos": {
    titulo: "HACCP, Pontos",
    serve: "Tem os equipamentos e os pontos que se medem em cada turno, com os limites.",
    tarefas: [
      { titulo: "Criar um ponto", passos: ["Carrega em Novo ponto.", "Escolhe o tipo, os limites e os turnos em que se mede.", "Guarda."] },
      { titulo: "Ver um mês", passos: ["No ponto, abre a vista mensal."] },
    ],
    atencao: ["Os limites têm de ser os do teu plano HACCP.", "Um ponto desativado deixa de ser pedido, mas os registos ficam."],
  },
  "/haccp/fornecedores": {
    titulo: "HACCP, Fornecedores",
    serve: "É a lista de quem entrega mercadoria, para a escolheres na receção.",
    tarefas: [{ titulo: "Acrescentar um fornecedor", passos: ["Carrega em Novo fornecedor.", "Escreve o nome e, se o tiveres, o NIF."] }],
    atencao: ["Também podes criar um fornecedor durante a receção."],
  },
  "/margens": {
    titulo: "Resultados, Margens",
    serve: "Mostra quanto fica de cada prato, depois de pagos os ingredientes.",
    tarefas: [
      { titulo: "Encontrar os pratos que rendem pouco", passos: ["Vê os que estão abaixo do alvo.", "Abre a ficha do prato e revê as quantidades, os custos ou o preço."] },
      { titulo: "Validar fichas", passos: ["Em Fichas por validar, começa pelas dos pratos mais vendidos."] },
    ],
    atencao: ["Um prato com ingredientes por ligar à despensa mostra um custo abaixo do real.", "A margem alvo muda-se em Definições, Despensa."],
  },
  "/estatisticas": {
    titulo: "Resultados, Estatísticas",
    serve: "Mostra as vendas por período, refeição e dia da semana, e que pratos vendem e rendem mais.",
    tarefas: [{ titulo: "Responder a uma pergunta", passos: ["Escolhe uma das perguntas prontas.", "Ou escolhe o período, a refeição e os dias."] }],
    atencao: ["As vendas de sala entram pelo Fecho do dia. Sem ele, os números ficam por baixo.", "As de take-away entram sozinhas."],
  },
  "/fecho-dia": {
    titulo: "Resultados, Fecho do dia",
    serve: "Lê o ficheiro SAF-T do programa de faturação e tira da despensa o que se vendeu.",
    tarefas: [
      { titulo: "Fechar o dia", passos: ["Tira o SAF-T do teu programa de faturação.", "Carrega em Importar SAF-T (.xml).", "Diz a que prato corresponde cada código novo.", "Carrega em Aplicar fecho."] },
    ],
    atencao: ["Importar o mesmo ficheiro outra vez não tira a mesma coisa duas vezes.", "Um prato sem ficha técnica não tira nada da despensa.", "O ficheiro pode ter até 4 MB."],
  },
  "/conta": {
    titulo: "A minha conta",
    serve: "Mostra o teu email, o teu perfil e o que podes ver.",
    tarefas: [{ titulo: "Mudar a palavra-passe", passos: ["Carrega em Mudar a palavra-passe.", "Escreve o teu email.", "Abre a ligação que recebes e escolhe a nova."] }],
    atencao: ["O perfil só o dono o muda."],
  },
  "/definicoes": {
    titulo: "Definições",
    serve: "É onde se diz como a casa funciona: mesas, turnos, take-away, margem alvo, equipa e HACCP.",
    tarefas: [
      { titulo: "Preparar as reservas", passos: ["Em Serviço, cria as mesas e os turnos."] },
      { titulo: "Convidar alguém", passos: ["Em Equipa, escreve o email e escolhe o perfil.", "Cada perfil vê só a sua área."] },
      { titulo: "Mudar o aspeto", passos: ["Em A casa, escolhe o logótipo, o tom das mensagens e as cores que o cliente vê."] },
    ],
    atencao: ["A casa e Equipa só aparecem ao dono.", "Apagar registos antigos do HACCP não se pode desfazer."],
  },
};

const dentro = (caminho: string, rota: string) => caminho === rota || caminho.startsWith(rota + "/");

// O texto do ecrã onde se está; uma página interior usa a do ecrã a que pertence. Ganha a rota mais longa.
export function ajudaDoEcra(caminho: string): AjudaEcra | null {
  const rota = Object.keys(AJUDA)
    .filter((r) => dentro(caminho, r))
    .sort((a, b) => b.length - a.length)[0];
  return rota ? AJUDA[rota] : null;
}

// Os ecrãs que este perfil vê, por ordem de menu, com a conta e as definições no fim. Sem repetidos.
export const ecrasDe = (role: MemberRole): string[] => [
  ...new Set([...menusDe(role).flatMap((m) => [m.rota, ...m.separadores.map((s) => s.rota)]), "/conta", ...(veDefinicoes(role) ? ["/definicoes"] : [])]),
];
export const ancora = (rota: string) => rota.slice(1).replace("/", "-");

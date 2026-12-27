import { Link } from "react-router-dom";
import { LOGO_NOSTOS } from "@/components/site/logotipos";
import { Rodape, useInicioDaPagina, usePageMeta } from "@/components/site/SiteChrome";

// nostos.pt/privacidade (27-12-2026). Cobre o site da marca e o pedido de contacto
// de /rest (public_create_lead). Rever se o que recolhemos mudar.
const SECCOES: [string, string][] = [
  ["Quem é responsável", "Omnai Consulting, Lda., NIPC 519270592, Rua dos Janotas 12, 3.º B, 2715-094 Pero Pinheiro. Para qualquer assunto de privacidade: privacy@omnai.pt."],
  ["Que dados recolhemos", "No pedido de demonstração do nostos rest: nome, nome do restaurante, telefone ou email e a mensagem, se a escrever. Os botões «Fale connosco» levam ao formulário de omnai.pt, que tem política própria. As páginas da marca não usam cookies nem ferramentas de publicidade ou de estatística; o navegador guarda apenas, até fechar o separador, a posição em que estava na página."],
  ["Para que os usamos", "Para responder ao pedido e dar-lhe seguimento. O fundamento é a preparação de um possível contrato a seu pedido e, nos restantes casos, o nosso interesse legítimo em responder a quem nos escreve (artigo 6.º, n.º 1, alíneas b) e f) do RGPD)."],
  ["Onde ficam e quem os trata por nós", "O pedido fica guardado na nossa base de dados na União Europeia (Supabase, Irlanda). O site está alojado na Vercel e as letras são carregadas da Google Fonts, que recebe o seu endereço IP. Alguns destes fornecedores têm sede nos Estados Unidos; as transferências assentam nas garantias previstas no RGPD, como as cláusulas contratuais-tipo. Não vendemos nem cedemos os seus dados."],
  ["Reservas e encomendas num restaurante", "Quando reserva mesa ou faz uma encomenda na página de um restaurante, o responsável pelos seus dados é esse restaurante. O nostos trata-os por conta dele. Dirija os seus pedidos ao restaurante; se nos escrever, encaminhamos."],
  ["Durante quanto tempo", "Enquanto forem precisos para responder e dar seguimento ao pedido. Pode pedir que os apaguemos em qualquer altura."],
  ["Os seus direitos", "Pode pedir acesso, correção, apagamento, limitação ou portabilidade dos seus dados e opor-se ao tratamento, escrevendo para privacy@omnai.pt. Pode também apresentar reclamação à Comissão Nacional de Proteção de Dados (cnpd.pt)."],
];

export default function Privacidade() {
  useInicioDaPagina();
  usePageMeta("nostos · política de privacidade", "Que dados recolhemos em nostos.pt, para quê, durante quanto tempo e como exercer os seus direitos.");
  return (
    <div className="nostos-site min-h-screen bg-[var(--fundo)] text-[var(--texto)] antialiased">
      <header className="container flex items-center py-6">
        <Link to="/" aria-label="nostos, página da marca" className="flex min-h-11 items-center">
          <img src={LOGO_NOSTOS} alt="nostos" className="h-11 w-auto sm:h-[52px]" />
        </Link>
      </header>
      <main className="container pb-20 pt-6 sm:pt-12">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold leading-[1.04] tracking-[-0.03em] sm:text-6xl">Política de privacidade</h1>
          <p className="mt-4 text-[var(--texto-2)]">Última atualização: 27 de dezembro de 2026</p>
          {SECCOES.map(([titulo, texto]) => (
            <section key={titulo} className="mt-9">
              <h2 className="text-xl font-bold tracking-[-0.015em]">{titulo}</h2>
              <p className="mt-2 leading-relaxed">{texto}</p>
            </section>
          ))}
        </div>
      </main>
      <Rodape />
    </div>
  );
}

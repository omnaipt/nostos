// "A ponte": de um lado o registo original, tal como o cliente o tem; do outro,
// o que o produto entendeu e preparou. IBM Plex Mono só no registo original.
export function Ponte({
  origem,
  original,
  titulo,
  frase,
  detalhe,
}: {
  origem: string;
  original: string;
  titulo: string;
  frase: string;
  detalhe: string;
}) {
  return (
    <div className="grid overflow-hidden rounded-[20px] sm:grid-cols-[2fr_3fr]">
      <div className="bg-[var(--havia)] p-6 text-white sm:p-7">
        <p className="text-sm">{origem}</p>
        <p className="mt-3 whitespace-pre-wrap font-['IBM_Plex_Mono',ui-monospace,monospace] text-[15px] leading-relaxed">
          {original}
        </p>
      </div>
      <div className="bg-[var(--agora)] p-6 text-[var(--tinta)] sm:p-7">
        <p className="font-semibold">{titulo}</p>
        <p className="mt-2 text-4xl font-bold leading-none tracking-[-0.035em] sm:text-5xl">{frase}</p>
        <p className="mt-4 text-[15px] leading-relaxed">{detalhe}</p>
      </div>
    </div>
  );
}

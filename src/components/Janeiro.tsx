import { campanha, campanhaAtiva } from "@/lib/campanha";
import { linkPersonalizado, useInteresses } from "@/lib/interesses";
import { Ingles, Titulo } from "./Secao";

// Bloco da campanha de janeiro (lib/campanha.ts), antes dos planos.
// Só passos que já são verdade no site: chamar no WhatsApp, fazer a aula
// experimental grátis e combinar dia, horário e formato.
const passos = [
  { titulo: "Me chama no WhatsApp", texto: "Conta seu objetivo e o que você curte. A mensagem já vai pronta." },
  { titulo: "Aula experimental grátis", texto: "Uma primeira conversa pra entender seu nível e mostrar como as aulas funcionam." },
  { titulo: "Janeiro já começa", texto: "A gente fecha dia, horário e formato, online ou presencial, e você entra no ano falando." },
];

export function Janeiro() {
  const interesses = useInteresses();
  if (!campanhaAtiva) return null;

  return (
    <section id="janeiro" className="relative scroll-mt-28 overflow-hidden bg-carvao text-off">
      <div className="pauta-clara absolute inset-0" aria-hidden />
      <div className="recuo relative mx-auto grid max-w-[1500px] gap-12 py-20 md:grid-cols-12 md:gap-6 md:py-28">
        <div className="md:col-span-5">
          <Titulo>Dessa vez, sai do papel.</Titulo>
          <Ingles tom="escuro" className="mt-4 md:mt-6">
            New year, new language. For real.
          </Ingles>
          <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-off/80">
            Todo fim de ano o inglês entra na lista de promessas. Garanta seu horário de janeiro até {campanha.prazo} e comece o ano com as aulas no calendário.
          </p>
        </div>

        <div className="flex flex-col gap-8 md:col-span-6 md:col-start-7">
          <ol className="border-t border-off/15">
            {passos.map((p, i) => (
              <li key={p.titulo} className="flex gap-5 border-b border-off/15 py-6">
                <span className="display text-5xl text-caneta-clara tabular-nums">{i + 1}</span>
                <div>
                  <p className="text-xl font-semibold">{p.titulo}</p>
                  <p className="mt-1 leading-relaxed text-off/75">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a data-agendar href={linkPersonalizado(interesses)} target="_blank" rel="noreferrer" className="botao bg-caneta text-off hover:bg-off hover:text-preto">
              Garantir meu horário de janeiro <span className="seta" aria-hidden>→</span>
            </a>
            <p className="w-full text-sm font-semibold text-caneta-clara">Prazo: até {campanha.prazo}.</p>
            <p className="text-sm text-off/70">Vai estudar com alguém? Em dupla, cada um paga menos.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

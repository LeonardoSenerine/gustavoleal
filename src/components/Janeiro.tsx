import { useRef, useState } from "react";
import { campanha, campanhaAtiva } from "@/lib/campanha";
import { linkPersonalizado, useInteresses } from "@/lib/interesses";
import { Ingles, Titulo } from "./Secao";

// Bloco da campanha de janeiro (lib/campanha.ts), antes dos planos. O texto
// segue o vídeo da campanha (o do hero); aqui entra o vídeo de apresentação,
// que mostra como são as aulas. Só passos que já são verdade no site.
const passos = [
  { titulo: "Me chama no WhatsApp", texto: "Conta seu objetivo e o que você curte. A mensagem já vai pronta." },
  { titulo: "Aula experimental grátis", texto: "Uma primeira conversa pra entender seu nível e mostrar como as aulas funcionam." },
  { titulo: "Janeiro já começa", texto: "A gente fecha dia, horário e formato das suas aulas, online ou presencial, e você entra no ano falando." },
];

// O vídeo de apresentação, parado na capa até a pessoa tocar.
function Apresentacao() {
  const video = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);

  function assistir() {
    const v = video.current;
    if (!v) return;
    v.controls = true;
    v.muted = false;
    v.play().catch(() => {});
    setTocando(true);
  }

  return (
    <figure className="mt-10 w-[min(100%,300px)]">
      <div className="relative overflow-hidden rounded-[18px] bg-preto shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] ring-2 ring-off/15">
        <video
          ref={video}
          className="aspect-[9/16] w-full object-cover"
          src="/media/apresentacao.mp4"
          poster="/media/apresentacao.jpg"
          playsInline
          preload="none"
          onEnded={() => setTocando(false)}
          aria-label="Gustavo Leal explicando como são as aulas"
        />
        {!tocando && (
          <button type="button" onClick={assistir} className="group absolute inset-0 flex items-end justify-start bg-gradient-to-t from-preto/70 via-transparent to-transparent p-4 text-left">
            <span className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-caneta transition-transform duration-500 group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="ml-0.5 size-5 fill-current" aria-hidden>
                  <path d="M6 4l14 8-14 8z" />
                </svg>
              </span>
              <span>
                <span className="block font-semibold">Como são as aulas</span>
                <span className="block text-sm text-off/70">21 segundos, com som</span>
              </span>
            </span>
          </button>
        )}
      </div>
    </figure>
  );
}

export function Janeiro() {
  const interesses = useInteresses();
  if (!campanhaAtiva) return null;

  return (
    <section id="janeiro" className="relative scroll-mt-28 overflow-hidden bg-carvao text-off">
      <div className="pauta-clara absolute inset-0" aria-hidden />
      <div className="recuo relative mx-auto grid max-w-[1500px] gap-12 py-20 md:grid-cols-12 md:gap-6 md:py-28">
        <div className="md:col-span-5">
          <Titulo>Chega de curso cansativo.</Titulo>
          <Ingles tom="escuro" className="mt-4 md:mt-6">
            Why not do it differently in 2027?
          </Ingles>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-off/80">
            Nada de ficar sempre nas mesmas regras gramaticais, fazendo exercício sem parar, com medo de errar. As aulas são planejadas pra sua personalidade e pros
            assuntos que você gosta, como séries. Inglês na prática, de um jeito interessante.
          </p>
          <Apresentacao />
        </div>

        <div className="flex flex-col gap-8 md:col-span-6 md:col-start-7 md:justify-center">
          <p className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">Aulas abertas pra janeiro.</p>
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
              Quero começar as aulas em janeiro <span className="seta" aria-hidden>→</span>
            </a>
            <p className="w-full text-sm font-semibold text-caneta-clara">Prazo: até {campanha.prazo}.</p>
            <p className="text-sm text-off/70">Vai estudar com alguém? Em dupla, cada um paga menos.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

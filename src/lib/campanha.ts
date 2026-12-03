// Campanha de dezembro: chamar os alunos pra fechar o horário de janeiro.
// Enquanto estiver no ar, troca só algumas partes do site (faixa no
// cabeçalho, texto do hero, bloco #janeiro e a mensagem do WhatsApp).
// Desliga sozinha em "fim"; nada mais precisa ser desfeito.
//
// Pra ver no endereço: ?campanha=1 força ligada, ?campanha=0 força desligada.
export const campanha = {
  // Último dia pra garantir o horário de janeiro, como aparece no site.
  prazo: "30 de dezembro",
  // Primeiro dia em que ela NÃO aparece mais (o dia seguinte ao prazo).
  fim: "2026-12-31",
  mensagem: "Oi, Gustavo! Vi seu vídeo e quero tirar o inglês do papel. Quero entrar nas turmas de janeiro.",
};

function calcular() {
  if (typeof window === "undefined") return false;
  const forcar = new URLSearchParams(window.location.search).get("campanha");
  if (forcar === "1") return true;
  if (forcar === "0") return false;
  return new Date() < new Date(`${campanha.fim}T00:00:00-03:00`);
}

export const campanhaAtiva = calcular();

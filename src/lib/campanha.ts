// Campanha de dezembro: chamar os alunos pra fechar o horário de janeiro.
// Enquanto estiver no ar, troca só algumas partes do site (faixa no
// cabeçalho, texto do hero, bloco #janeiro e a mensagem do WhatsApp).
// Desliga sozinha em "fim"; nada mais precisa ser desfeito.
//
// Pra ver no endereço: ?campanha=1 força ligada, ?campanha=0 força desligada.
export const campanha = {
  // Primeiro dia em que ela NÃO aparece mais.
  fim: "2027-02-01",
  mensagem: "Oi, Gustavo! Quero cumprir a promessa de ano novo e garantir meu horário de aulas pra janeiro.",
};

function calcular() {
  if (typeof window === "undefined") return false;
  const forcar = new URLSearchParams(window.location.search).get("campanha");
  if (forcar === "1") return true;
  if (forcar === "0") return false;
  return new Date() < new Date(`${campanha.fim}T00:00:00-03:00`);
}

export const campanhaAtiva = calcular();

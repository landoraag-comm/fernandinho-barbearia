/**
 * Informações da Barbearia do Fernandinho.
 * Troque aqui sempre que algo mudar — o site inteiro lê deste arquivo.
 * Telefones e horário tirados do adesivo da fachada (nº 2229).
 * ⚠ Ainda falta confirmar: rua, bairro, cidade, CEP e Instagram (address / instagram abaixo).
 */
export const site = {
  name: "Barbearia do Fernandinho",
  tagline: "Corte & Barba",
  slogan: "Tradição na régua e na navalha.",
  since: 2012,
  city: "SP",
  address: {
    street: "Nº 2229",
    district: "",
    city: "SP",
    zip: "",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Barbearia+do+Fernandinho+2229",
    mapsEmbed: "https://www.google.com/maps?q=Barbearia+do+Fernandinho+2229&output=embed",
  },
  /** Deixe url vazia para esconder o Instagram no site. */
  instagram: {
    handle: "",
    url: "",
  },
  phone: "(17) 99204-0000",
  /** WhatsApp principal (Fernandinho): 55 + DDD + número, só números. */
  whatsapp: "5517992040000",
  whatsappMessage: "Olá! Vim pelo site da Barbearia do Fernandinho e quero marcar um horário.",
  /** Outros números do adesivo da fachada. */
  phones: [
    { name: "Fernandinho", phone: "(17) 99204-0000" },
    { name: "Barber", phone: "(17) 99722-6758" },
    { name: "Ray Barber", phone: "(17) 99612-2932" },
  ],
  /** Foto de fundo do topo do site: a fachada com o letreiro novo. */
  heroImage: "/fotos/fachada.jpg",
  /** Versão quadrada para o celular (mostra a fachada inteira sem ocupar a tela toda). */
  heroImageMobile: "/fotos/fachada-mobile.jpg",
  /** Horário geral exibido no site (o de cada barbeiro é configurado no painel). */
  hours: [
    { days: "Com hora marcada", time: "09h30 – 19h" },
  ],
  /** Quantos dias à frente o cliente pode agendar. */
  bookingWindowDays: 30,
  /** Intervalo padrão da agenda, em minutos (cada barbeiro pode mudar o seu). */
  slotMinutes: 60,
} as const;

export function whatsappLink(text: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Endereço numa linha, sem partes vazias. */
export function addressLine(withCity = false) {
  const parts: string[] = [site.address.street, site.address.district, withCity ? site.address.city : ""];
  return parts.filter(Boolean).join(", ");
}

/* =====================================================================
   CONFIGURAÇÃO DO SITE: quase tudo que muda está nas listas abaixo.
   Itens marcados com PROVISÓRIO precisam ser substituídos.
   ===================================================================== */

/* 1. DADOS GERAIS */
const SITE_CONFIG = {
  businessName: "NOME PROVISÓRIO",               // PROVISÓRIO
  city: "São José do Rio Preto - SP",
  whatsapp: "5517999999999",                     // PROVISÓRIO: 55 + DDD + número, só dígitos
  whatsappDisplay: "(17) 99999-9999",            // PROVISÓRIO: como aparece na tela
  whatsappMessage: "Olá! Vi o site da oficina e gostaria de solicitar um orçamento para o meu veículo.",
  instagram: "https://instagram.com/perfilprovisorio", // PROVISÓRIO
  instagramHandle: "@perfilprovisorio",          // PROVISÓRIO
  address: "ENDEREÇO A DEFINIR",                 // PROVISÓRIO
  openingHours: "HORÁRIOS A DEFINIR"             // PROVISÓRIO
};

/* 2. FOTO PRINCIPAL
   Para usar a sua: salve em assets/img/ e escreva, ex.: "assets/img/oficina.jpg".
   A atual é uma foto de referência do Unsplash (Kate Ibragimova). */
const unsplash = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=70&w=${w}`;
const IMAGES = {
  hero: unsplash("photo-1625047509248-ec889cbff17f", 1000)   // PROVISÓRIO
};

/* 3. PROFISSIONAIS (textos e fotos PROVISÓRIOS) */
const PROFESSIONALS = [
  {
    name: "Nome do mecânico 1",
    role: "Mecânico responsável",
    bio: "Tem experiência prática com mecânica desde os 16 anos. Também grava vídeos para explicar serviços e cuidados com o veículo.",
    photo: "assets/img/mecanico-1.svg"
  },
  {
    name: "Nome do mecânico 2",
    role: "Mecânico",
    bio: "Espaço para contar a trajetória e a experiência do segundo profissional.",
    photo: "assets/img/mecanico-2.svg"
  }
];

/* 4. SERVIÇOS (DEMONSTRATIVOS: confirme antes de publicar)
   icon: diagnostico, preventiva, corretiva, revisao, freios, suspensao, motor, outros */
const SERVICES = [
  { icon: "diagnostico", name: "Diagnóstico automotivo", text: "Avaliação para entender a origem de ruídos, falhas e avisos no painel." },
  { icon: "preventiva",  name: "Manutenção preventiva",  text: "Cuidados periódicos para acompanhar o estado do veículo." },
  { icon: "corretiva",   name: "Manutenção corretiva",   text: "Reparo de problemas identificados na avaliação." },
  { icon: "revisao",     name: "Revisão de componentes", text: "Verificação de itens sujeitos a desgaste." },
  { icon: "freios",      name: "Sistema de freios",      text: "Atenção a ruídos, vibrações e mudanças no pedal." },
  { icon: "suspensao",   name: "Suspensão",              text: "Para batidas, folgas ou instabilidade ao rodar." },
  { icon: "motor",       name: "Motor",                  text: "Avaliação de funcionamento, vazamentos e temperatura." },
  { icon: "outros",      name: "Outros serviços",        text: "Não encontrou o que precisa? Pergunte pelo WhatsApp." }
];

/* 5. VÍDEOS (PROVISÓRIOS)
   url: link do Reel. Ex.: "https://www.instagram.com/reel/CODIGO/"
   thumb: imagem vertical (9:16), ex.: "assets/img/reel-freios.jpg"
   embed: true faz o Reel tocar dentro do site (exige perfil público). */
const VIDEOS = [
  { title: "Título do vídeo 1", url: "", thumb: unsplash("photo-1775590766345-c117265f0c1b", 540), fallback: "assets/img/video-1.svg", embed: false },
  { title: "Título do vídeo 2", url: "", thumb: unsplash("photo-1771340742493-52fbd5476ccb", 540), fallback: "assets/img/video-2.svg", embed: false },
  { title: "Título do vídeo 3", url: "", thumb: unsplash("photo-1760317890322-364a810cd4da", 540), fallback: "assets/img/video-3.svg", embed: false }
];

/* 6. DIFERENCIAIS */
const PRINCIPLES = [
  { title: "Atendimento próximo", text: "Você fala direto com quem trabalha no veículo." },
  { title: "Explicação clara", text: "O problema identificado é explicado em linguagem simples." },
  { title: "Transparência", text: "Apresentamos o que será feito para você decidir com informação." },
  { title: "Atenção aos detalhes", text: "O que você relata é levado em conta na avaliação." },
  { title: "Responsabilidade", text: "Cuidado em cada etapa da execução do serviço." }
];

/* =====================================================================
   DAQUI PARA BAIXO: funcionamento. Não é preciso editar para atualizar.
   ===================================================================== */
const ICONS = {
  diagnostico: '<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6M7 10h2l1-2 1 4 1-2h1"/>',
  preventiva: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 15l3 3 5-5"/>',
  corretiva: '<path d="M14.5 6a4.5 4.5 0 0 0 6 5.5L11 21l-4-4 9.5-9.5M14.5 6a4.5 4.5 0 0 1 4-3l-2.5 3 2 2 3-2.5"/>',
  revisao: '<path d="M9 4h6v3H9zM9 5H5v16h14V5h-4M8 12h8M8 16h5"/>',
  freios: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M17 5a10 10 0 0 1 3 11"/>',
  suspensao: '<path d="M12 2v3M6 6l12 3-12 3 12 3-12 3M12 19v3"/>',
  motor: '<path d="M4 9h3V7h8l3 4h3v7h-4l-2 2H8l-4-4zM9 4h5M11.5 4v3"/>',
  outros: '<path d="M12 5v14M5 12h14"/>'
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// Cria um elemento de forma segura (o texto nunca é interpretado como HTML)
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

// Se uma imagem não carregar, mostra o provisório local
function image(src, fallback, alt, w, h) {
  const img = el("img", { alt, width: w, height: h, loading: "lazy" });
  img.onerror = () => { img.onerror = null; img.src = fallback; };
  img.src = src;
  return img;
}

const externo = (a, href) => Object.assign(a, { href, target: "_blank", rel: "noopener" });

// Textos e links gerais
$$("[data-config]").forEach((n) => { n.textContent = SITE_CONFIG[n.dataset.config]; });
const whatsappURL = `https://wa.me/${SITE_CONFIG.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`;
$$("[data-whatsapp]").forEach((a) => externo(a, whatsappURL));
$$("[data-instagram]").forEach((a) => externo(a, SITE_CONFIG.instagram));
$("#ano").textContent = new Date().getFullYear();

$$("[data-img]").forEach((img) => {
  const local = img.getAttribute("src");
  img.onerror = () => { img.onerror = null; img.src = local; };
  img.src = IMAGES[img.dataset.img];
});

// Listas
PROFESSIONALS.forEach((p) => $("#lista-profissionais").append(
  el("article", { className: "profissional revela" },
    image(p.photo, p.photo, `Foto de ${p.name}`, 600, 720),
    el("div", {}, el("p", { className: "cargo", textContent: p.role }), el("h3", { textContent: p.name }), el("p", { textContent: p.bio })))
));

SERVICES.forEach((s, i) => {
  const icone = el("span", { className: "icone" });
  icone.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[s.icon] || ICONS.outros}</svg>`;
  $("#lista-servicos").append(el("li", { className: "revela" },
    el("span", { className: "num", textContent: String(i + 1).padStart(2, "0") }),
    icone, el("h3", { textContent: s.name }), el("p", { textContent: s.text })));
});

VIDEOS.forEach((v) => {
  const link = externo(el("a", { className: "video__capa" }), v.url || SITE_CONFIG.instagram);
  link.setAttribute("aria-label", `Assistir no Instagram: ${v.title}`);
  link.append(image(v.thumb, v.fallback, "", 540, 960), el("span", { className: "play" }));
  const card = el("li", { className: "video revela" }, link, el("h3", { textContent: v.title }));

  // Incorporação opcional: o Instagram só é carregado depois do clique
  const reel = v.url.match(/instagram\.com\/(?:reel|p)\/([\w-]+)/);
  if (v.embed && reel) {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      link.replaceWith(el("iframe", { className: "video__capa", title: v.title, allowFullscreen: true,
        src: `https://www.instagram.com/reel/${reel[1]}/embed/` }));
    });
  }
  $("#lista-videos").append(card);
});

PRINCIPLES.forEach((d) => $("#lista-diferenciais").append(
  el("li", { className: "revela" }, el("h3", { textContent: d.title }), el("p", { textContent: d.text }))
));

// Menu do celular
const botao = $(".menu-btn");
const menu = $("#menu");
function abrirMenu(aberto) {
  menu.classList.toggle("aberto", aberto);
  botao.setAttribute("aria-expanded", aberto);
}
botao.addEventListener("click", () => abrirMenu(botao.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) abrirMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("aberto")) { abrirMenu(false); botao.focus(); }
});

// Animação de entrada e botão fixo (escondido no topo e no contato)
if ("IntersectionObserver" in window) {
  const entrada = new IntersectionObserver((itens) => itens.forEach((i) => {
    if (i.isIntersecting) { i.target.classList.add("visivel"); entrada.unobserve(i.target); }
  }), { threshold: 0.1 });
  document.documentElement.classList.add("anima");
  $$(".revela").forEach((n) => entrada.observe(n));

  const vistos = new Set();
  const fixo = new IntersectionObserver((itens) => {
    itens.forEach((i) => (i.isIntersecting ? vistos.add(i.target) : vistos.delete(i.target)));
    $(".zap-fixo").classList.toggle("ativo", vistos.size === 0);
  });
  [".hero .acoes", "#contato", ".rodape"].forEach((s) => fixo.observe($(s)));
}

/* Doce Encanto — lógica do site
   Os dados da loja ficam em js/config.js */
(() => {
const $ = id => document.getElementById(id);
const zapIcon = '<svg viewBox="0 0 32 32" fill="#fff" aria-hidden="true"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm6.4 18.2c-.3.8-1.6 1.5-2.2 1.6-.6.1-1.3.1-2.1-.1-.5-.2-1.1-.4-1.9-.7-3.3-1.4-5.5-4.7-5.6-4.9-.2-.2-1.4-1.8-1.4-3.5s.9-2.4 1.2-2.8c.3-.3.7-.4.9-.4h.7c.2 0 .5-.1.8.6.3.7 1 2.4 1.1 2.6.1.2.1.4 0 .6-.1.2-.2.4-.4.6l-.5.6c-.2.2-.4.4-.2.7.2.4.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.4.2.6.1.8-.1.2-.2.9-1 1.1-1.4.2-.4.5-.3.8-.2.3.1 2.1 1 2.4 1.2.4.2.6.3.7.4.1.3.1.9-.1 1.6z"/></svg>';
const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- WhatsApp ---------- */
const linkZap = msg => "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);
function abrirZap(msg){ window.open(linkZap(msg), "_blank", "noopener"); }
function pedir(nome, preco, tam){
  abrirZap(`Olá! 🎂 Vi o site da ${CONFIG.nomeLoja} e gostaria de encomendar:\n\n*${nome}* (${tam}) — ${preco}\n\nPode me passar as datas disponíveis?`);
}

/* ---------- Favoritos (salvos no navegador) ---------- */
const CHAVE_FAV = "doce-encanto-favoritos";
let favoritos = new Set();
try { favoritos = new Set(JSON.parse(localStorage.getItem(CHAVE_FAV) || "[]")); } catch (e) {}
function salvarFavoritos(){ try { localStorage.setItem(CHAVE_FAV, JSON.stringify([...favoritos])); } catch (e) {} }

/* escurece/clareia cor hex */
function tom(hex,p){
  let n=parseInt(hex.slice(1),16),r=(n>>16)+p,g=((n>>8)&255)+p,b=(n&255)+p;
  r=Math.max(0,Math.min(255,r));g=Math.max(0,Math.min(255,g));b=Math.max(0,Math.min(255,b));
  return "#"+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);
}

/* desenha um bolo em SVG */
function desenhaBolo(b, id){
  const m=b.massa, c=b.cobertura, esc=tom(m,-35), rec=tom(c,-15);
  let topo="";
  if(b.enfeite==="morango"){
    topo=[60,100,140].map((x,i)=>`<g transform="translate(${x},${i==1?42:50})"><path d="M0 0c-11 0-14 10-10 18 3 6 8 10 10 10s7-4 10-10c4-8 1-18-10-18z" fill="#e23c55"/><path d="M-7 -1l4 -6 3 4 3-4 4 6z" fill="#4f9a4a"/><circle cx="-4" cy="8" r="1" fill="#ffd"/><circle cx="3" cy="12" r="1" fill="#ffd"/><circle cx="2" cy="5" r="1" fill="#ffd"/></g>`).join("");
  }else if(b.enfeite==="cereja"){
    topo=[70,100,130].map((x,i)=>`<g><path d="M${x} ${i==1?40:48} q4 -16 12 -20" stroke="#5b7a3a" stroke-width="2" fill="none"/><circle cx="${x}" cy="${(i==1?40:48)+8}" r="10" fill="#c8203e"/><circle cx="${x-3}" cy="${(i==1?40:48)+5}" r="3" fill="#fff" opacity=".6"/></g>`).join("");
  }else if(b.enfeite==="flor"){
    const flor=(x,y,cor)=>`<g transform="translate(${x},${y})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-8" rx="6" ry="9" fill="${cor}" transform="rotate(${a})"/>`).join("")}<circle r="5" fill="#f6c453"/></g>`;
    topo=flor(65,55,"#f4a6b8")+flor(100,46,"#ffffff")+flor(135,55,"#e8b4e0")+`<path d="M78 60l10-6M122 60l-10-6" stroke="#7bab6b" stroke-width="3"/>`;
  }else if(b.enfeite==="chocolate"){
    topo=[55,75,95,115,135,150].map((x,i)=>`<circle cx="${x}" cy="${58-(i%2)*6}" r="8" fill="#3a1f15"/><circle cx="${x-2}" cy="${55-(i%2)*6}" r="2.2" fill="#fff" opacity=".35"/>`).join("")+`<rect x="92" y="22" width="16" height="34" rx="3" fill="#5c3424" transform="rotate(12 100 40)"/>`;
  }else{
    const cores=["#f48fb1","#81d4fa","#ffe082","#a5d6a7","#ce93d8"];
    topo=Array.from({length:18},(_,i)=>`<rect x="${42+(i*37)%118}" y="${50+(i*13)%14}" width="7" height="3" rx="1.5" fill="${cores[i%5]}" transform="rotate(${(i*47)%180} ${45+(i*37)%118} ${52+(i*13)%14})"/>`).join("");
  }
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="182" rx="88" ry="10" fill="#000" opacity=".07"/>
    <ellipse cx="100" cy="172" rx="86" ry="13" fill="#fff" stroke="#efe3e5" stroke-width="2"/>
    <rect x="32" y="70" width="136" height="98" rx="10" fill="${m}"/>
    <rect x="32" y="70" width="18" height="98" fill="#fff" opacity=".12"/>
    <rect x="32" y="102" width="136" height="9" fill="${rec}"/>
    <rect x="32" y="134" width="136" height="9" fill="${rec}"/>
    <rect x="150" y="70" width="18" height="98" rx="8" fill="${esc}" opacity=".35"/>
    <ellipse cx="100" cy="70" rx="68" ry="16" fill="${c}"/>
    <path d="M32 70 q0 14 6 16 q6 0 6 -8 q0 18 8 18 q8 0 7 -12 q2 10 9 8 q6 -2 6 -10 q1 22 10 22 q8 0 8 -16 q2 10 9 10 q7 0 7 -14 q1 16 9 16 q8 0 8 -12 q2 6 8 6 q6 0 6 -10 q2 12 9 12 q5 0 5 -10 L168 70 Z" fill="${c}"/>
    <ellipse cx="80" cy="66" rx="24" ry="5" fill="#fff" opacity=".35"/>
    ${topo}
  </svg>`;
}


/* ---------- Cards ---------- */
function botaoFav(nome){
  const ativo = favoritos.has(nome);
  return `<button class="fav" type="button" data-fav="${esc(nome)}" aria-pressed="${ativo}" aria-label="${ativo ? "Remover dos" : "Adicionar aos"} favoritos: ${esc(nome)}">${ativo ? "💗" : "🤍"}</button>`;
}
function botaoPedir(b){
  return `<button class="btn-zap" type="button" data-pedir="${esc(b.nome)}">${zapIcon}Encomendar</button>`;
}
function cardHTML(b){
  return `<article class="card surge" data-cat="${esc(b.cat)}">
    <div class="img" style="background:${b.fundo}">${desenhaBolo(b)}${botaoFav(b.nome)}</div>
    <div class="corpo">
      <span class="cat">${esc(b.cat)}</span>
      <h3 class="nome">${esc(b.nome)}</h3>
      <p class="desc">${esc(b.desc)}</p>
      <div class="rodape-card">
        <div class="preco"><small>${esc(b.tamanho)}</small><strong>${esc(b.preco)}</strong></div>
        ${botaoPedir(b)}
      </div>
    </div>
  </article>`;
}
function novidadeHTML(b){
  return `<article class="card-nov surge">
    <div class="img" style="background:${b.fundo}"><span class="tag-nova">Novo</span>${desenhaBolo(b)}</div>
    <div class="corpo">
      <span class="cat">Lançamento</span>
      <h3 class="nome">${esc(b.nome)}</h3>
      <p class="desc">${esc(b.desc)}</p>
      <div class="rodape-card" style="flex-direction:column;align-items:flex-start">
        <div class="preco"><small>${esc(b.tamanho)}</small><strong>${esc(b.preco)}</strong></div>
        ${botaoPedir(b)}
      </div>
    </div>
  </article>`;
}

/* ---------- Cardápio com filtros ---------- */
const TODOS = [...NOVIDADES, ...BOLOS];
let filtroAtual = "Todos";
function montarFiltros(){
  const cats = ["Todos", ...new Set(BOLOS.map(b => b.cat)), "Favoritos"];
  $("filtros").innerHTML = cats.map(c =>
    `<button class="filtro ${c === filtroAtual ? "ativo" : ""}" type="button" data-c="${esc(c)}" aria-pressed="${c === filtroAtual}">${c === "Favoritos" ? "💗 Favoritos" : esc(c)}</button>`).join("");
}
function mostrar(cat){
  filtroAtual = cat;
  const lista = cat === "Todos" ? BOLOS
    : cat === "Favoritos" ? TODOS.filter(b => favoritos.has(b.nome) && b.cat)
    : BOLOS.filter(b => b.cat === cat);
  $("listaBolos").innerHTML = lista.length ? lista.map(cardHTML).join("")
    : `<p class="vazio">Você ainda não tem favoritos. Toque no 🤍 dos bolos que mais gostar.</p>`;
  montarFiltros();
  observar();
}

/* ---------- Cliques (um único ouvinte para tudo) ---------- */
document.addEventListener("click", e => {
  const pedido = e.target.closest("[data-pedir]");
  if (pedido){
    const b = TODOS.find(x => x.nome === pedido.dataset.pedir);
    if (b) pedir(b.nome, b.preco, b.tamanho);
    return;
  }
  const fav = e.target.closest("[data-fav]");
  if (fav){
    const nome = fav.dataset.fav;
    favoritos.has(nome) ? favoritos.delete(nome) : favoritos.add(nome);
    salvarFavoritos();
    if (filtroAtual === "Favoritos") { mostrar("Favoritos"); return; }
    fav.outerHTML = botaoFav(nome);
    return;
  }
  const filtro = e.target.closest("[data-c]");
  if (filtro) mostrar(filtro.dataset.c);
});

/* ---------- Menu no celular ---------- */
const botaoMenu = $("botaoMenu"), menu = $("menu");
botaoMenu.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", aberto);
});
menu.addEventListener("click", e => {
  if (e.target.tagName === "A"){ menu.classList.remove("aberto"); botaoMenu.setAttribute("aria-expanded", false); }
});

/* ---------- Bolo personalizado ---------- */
const campoData = $("pData");
const minimo = new Date(); minimo.setDate(minimo.getDate() + CONFIG.antecedenciaDias);
campoData.min = `${minimo.getFullYear()}-${String(minimo.getMonth() + 1).padStart(2, "0")}-${String(minimo.getDate()).padStart(2, "0")}`; // data local, não UTC
$("formPers").addEventListener("submit", e => {
  e.preventDefault();
  const v = id => $(id).value.trim();
  if (v("pData") && v("pData") < campoData.min){
    campoData.setCustomValidity(`Escolha uma data a partir de ${campoData.min.split("-").reverse().join("/")}.`);
    campoData.reportValidity();
    return;
  }
  const d = v("pData").split("-").reverse().join("/");
  abrirZap(`Olá! 💕 Gostaria de um orçamento de *bolo personalizado*:\n\n👤 Nome: ${v("pNome")}\n📅 Data: ${d}\n🎉 Ocasião: ${v("pOcasiao")}\n👥 Tamanho: ${v("pTamanho")}\n🍰 Massa: ${v("pMassa")}\n🍫 Recheio: ${v("pRecheio")}\n🎨 Tema/ideia: ${v("pTema") || "-"}\n\nAguardo o valor, obrigada!`);
});
campoData.addEventListener("input", () => campoData.setCustomValidity(""));

/* ---------- Dados gerais ---------- */
$("boloHero").innerHTML = desenhaBolo({massa:"#fbe6d4", cobertura:"#f7b9c6", enfeite:"morango"});
$("listaNovidades").innerHTML = NOVIDADES.map(novidadeHTML).join("");
$("destaques").innerHTML = CONFIG.destaques.map(d => `<div><strong>${esc(d.valor)}</strong><span>${esc(d.texto)}</span></div>`).join("");
$("zapTexto").textContent = CONFIG.whatsapp.replace(/^55(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");
$("zapFlutuante").href = linkZap("Olá! Vim pelo site e gostaria de fazer uma encomenda 🎂");
["nomeLoja", "nomeRodape", "nomeCopy"].forEach(id => $(id).textContent = CONFIG.nomeLoja);
$("cidade").textContent = CONFIG.cidade;
$("horario").textContent = CONFIG.horario;
$("insta").textContent = CONFIG.instagram;
$("insta").href = "https://instagram.com/" + CONFIG.instagram.replace("@", "");
$("antecedencia").textContent = CONFIG.antecedenciaDias;
$("ano").textContent = new Date().getFullYear();

/* ---------- Animação ao rolar ---------- */
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting){ en.target.classList.add("visivel"); io.unobserve(en.target); }
}), { threshold: .12 });
function observar(){ document.querySelectorAll(".surge:not(.visivel)").forEach(el => io.observe(el)); }
mostrar("Todos");
})();

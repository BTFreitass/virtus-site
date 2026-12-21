/* Virtus Soluções Imobiliárias — comportamento do site */
(function () {
  "use strict";

  var cfg = window.VIRTUS || {};
  var phone = String(cfg.whatsapp || "").replace(/\D/g, "");
  if (phone.length < 12) phone = ""; // número ainda não preenchido em config.js

  function whatsLink(msg) {
    var text = encodeURIComponent(msg || cfg.whatsappMensagem || "");
    return phone ? "https://wa.me/" + phone + "?text=" + text : "#contato";
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---------- Links do WhatsApp ---------- */
  document.querySelectorAll("[data-whats]").forEach(function (a) {
    var msg = a.getAttribute("data-whats") || cfg.whatsappMensagem;
    a.href = whatsLink(msg);
    if (phone) { a.target = "_blank"; a.rel = "noopener"; }
  });

  /* ---------- Dados de contato ---------- */
  document.querySelectorAll("[data-cfg]").forEach(function (n) {
    var key = n.getAttribute("data-cfg");
    if (cfg[key] != null) n.textContent = cfg[key];
  });
  var waText = document.querySelector("[data-whats-text]");
  if (waText && phone) {
    var d = phone.replace(/^55/, "");
    waText.textContent = d.length >= 10
      ? "(" + d.slice(0, 2) + ") " + d.slice(2, d.length - 4) + "-" + d.slice(-4)
      : d;
  }

  /* ---------- Menu no celular ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Abas da busca ---------- */
  var searchBtnLabel = document.querySelector("#busca-botao span");
  var currentTab = "Comprar";
  var tabs = document.querySelectorAll(".tab");
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      tabs.forEach(function (o) { o.setAttribute("aria-selected", "false"); });
      t.setAttribute("aria-selected", "true");
      currentTab = t.textContent.trim();
      if (searchBtnLabel) searchBtnLabel.textContent = t.getAttribute("data-label");
    });
  });

  /* A busca envia o pedido pelo WhatsApp até existir um catálogo de imóveis */
  var search = document.getElementById("busca");
  if (search) {
    search.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(search);
      var msg = "Olá! Vim pelo site da Virtus.\n" +
        "Busca: " + currentTab + "\n" +
        "Tipo: " + f.get("tipo") + "\n" +
        "Local: " + (f.get("local") || "qualquer") + "\n" +
        "Faixa de preço: " + f.get("preco");
      window.open(whatsLink(msg), "_blank", "noopener");
    });
  }

  /* ---------- Imóveis em destaque ---------- */
  var list = document.getElementById("lista-imoveis");
  var pin = '<svg viewBox="0 0 24 24" fill="none" stroke="#CFA456" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
  if (list && Array.isArray(cfg.imoveis)) {
    cfg.imoveis.forEach(function (im) {
      var card = el("article", "card listing");

      var photo = el("div", "listing-photo");
      if (im.foto) {
        var img = el("img");
        img.src = im.foto; img.alt = im.titulo || ""; img.loading = "lazy";
        photo.appendChild(img);
      } else {
        photo.appendChild(el("span", "placeholder", "[FOTO DO IMÓVEL]"));
      }
      photo.appendChild(el("span", "tag", im.tag || ""));
      card.appendChild(photo);

      var body = el("div", "listing-body");
      var place = el("div", "listing-place");
      place.innerHTML = pin;
      place.appendChild(el("span", null, im.local || ""));
      body.appendChild(place);
      body.appendChild(el("h3", null, im.titulo || ""));

      var specs = el("div", "listing-specs");
      specs.appendChild(el("span", null, (im.quartos || "") + " quartos"));
      specs.appendChild(el("span", null, (im.banheiros || "") + " banheiros"));
      specs.appendChild(el("span", null, (im.vagas || "") + " vagas"));
      specs.appendChild(el("span", null, (im.area || "") + " m²"));
      body.appendChild(specs);

      var foot = el("div", "listing-foot");
      foot.appendChild(el("span", "price", im.preco || ""));
      var cta = el("a", null, "Tenho interesse");
      cta.href = whatsLink("Olá! Tenho interesse no imóvel: " + (im.titulo || "") + " (" + (im.local || "") + ").");
      if (phone) { cta.target = "_blank"; cta.rel = "noopener"; }
      foot.appendChild(cta);
      body.appendChild(foot);

      card.appendChild(body);
      list.appendChild(card);
    });
  }

  /* ---------- Formulário de contato → WhatsApp ---------- */
  var form = document.getElementById("form-contato");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(form);
      var msg = "Olá! Meu nome é " + f.get("nome") + ".\n" +
        "Meu WhatsApp: " + f.get("telefone") + "\n" +
        "O que procuro: " + (f.get("mensagem") || "-");
      window.open(whatsLink(msg), "_blank", "noopener");
    });
  }

  /* ---------- Ano no rodapé ---------- */
  var y = document.getElementById("ano");
  if (y) y.textContent = new Date().getFullYear();
})();

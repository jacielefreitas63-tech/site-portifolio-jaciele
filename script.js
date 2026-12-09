// Site portfólio — Jacyelle
// ---------------------------------------------------------------
// PARA CONFIGURAR O FORMULÁRIO DE CONTATO:
// O e-mail de contato está em CONTACT_EMAIL abaixo. Para trocar,
// edite apenas essa linha. O formulário abre o aplicativo de
// e-mail do visitante com a mensagem pronta para esse endereço.
// O botão de WhatsApp usa o número em WHATSAPP_NUMBER, no formato
// internacional (55 + DDD + número, só dígitos).
// ---------------------------------------------------------------
const CONTACT_EMAIL = "jacielefreitas63@gmail.com";
const WHATSAPP_NUMBER = "5511932147867";

document.addEventListener("DOMContentLoaded", () => {
  // Ano atual no rodapé
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Menu mobile
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Formulário de contato: abre o aplicativo de e-mail do visitante
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (!nome || !email || !mensagem) {
      status.textContent = "Preencha nome, e-mail e mensagem antes de enviar.";
      status.className = "form-status error";
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = "Confira o e-mail digitado — parece inválido.";
      status.className = "form-status error";
      return;
    }
    if (!CONTACT_EMAIL) {
      status.textContent =
        "O e-mail de contato ainda não foi configurado neste site. Fale comigo pelo WhatsApp (11) 93214-7867, pelo LinkedIn ou pelo GitHub — os links estão ao lado.";
      status.className = "form-status error";
      return;
    }

    const assunto = encodeURIComponent("Contato pelo portfólio — " + nome);
    const corpo = encodeURIComponent(
      "Olá, Jacyelle!\n\n" + mensagem + "\n\n— " + nome + " (" + email + ")"
    );
    window.location.href =
      "mailto:" + CONTACT_EMAIL + "?subject=" + assunto + "&body=" + corpo;
    status.textContent = "Abrindo o seu aplicativo de e-mail com a mensagem pronta.";
    status.className = "form-status ok";
  });
});

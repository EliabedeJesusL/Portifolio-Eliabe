document.addEventListener('DOMContentLoaded', function () {
  // Copiar e-mail
  const copyBtn = document.getElementById('copiarEmail');
  const emailInput = document.getElementById('emailDestino');
  const form = document.getElementById('formContato');
  const statusMsg = document.getElementById('statusMsg');
  const scrollButton = document.getElementById('scrollButton');

  if (copyBtn && emailInput) {
    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(emailInput.value);
        } else {
          emailInput.select();
          document.execCommand('copy');
        }
        const original = copyBtn.textContent;
        copyBtn.textContent = 'E-mail copiado!';
        setTimeout(() => (copyBtn.textContent = original), 1200);
      } catch (e) {
        if (statusMsg) statusMsg.textContent = 'Não foi possível copiar. Copie manualmente.';
      }
    });
  }

  // Enviar (abre o app de e-mail do usuário via mailto)
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const nome = document.getElementById('nome').value.trim();
      const replyEmail = document.getElementById('email').value.trim();
      const assunto = document.getElementById('assunto').value.trim();
      const mensagem = document.getElementById('mensagem').value.trim();

      if (!nome || !replyEmail || !assunto || !mensagem) {
        if (statusMsg) statusMsg.textContent = 'Preencha todos os campos.';
        return;
      }

      const to = 'eliabeloureiro07@gmail.com';
      const subject = encodeURIComponent(`[Portfólio] ${assunto}`);
      const body = encodeURIComponent(`Nome: ${nome}\nE-mail: ${replyEmail}\n\n${mensagem}`);
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;

      if (statusMsg) statusMsg.textContent = 'Abrindo seu app de e-mail...';
    });
  }

  // Botão "voltar ao topo" (classe .show controla a animação)
  if (scrollButton) {
    const toggleScrollButton = () => {
      const show = window.scrollY > 200;
      scrollButton.classList.toggle('show', show);
    };

    window.addEventListener('scroll', toggleScrollButton);
    toggleScrollButton(); // estado inicial
  }
});
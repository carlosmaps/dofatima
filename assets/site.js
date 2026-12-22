(() => {
  const menuButton = document.querySelector('[data-menu-button]');
  const menu = document.querySelector('[data-menu]');
  if (menuButton && menu) {
    menuButton.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      menuButton.textContent = open ? '×' : '☰';
    });
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      menu.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menu');
      menuButton.textContent = '☰';
    }));
    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) {
        menu.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.textContent = '☰';
      }
    });
  }

  const form = document.querySelector('#pedidoForm');
  if (form) {
    // Preenche o assunto e o interesse quando o visitante chega de um CTA interno.
    const query = new URLSearchParams(window.location.search);
    const assuntoSelect = form.querySelector('[name="assunto"]');
    const interesseSelect = form.querySelector('[name="interesse"]');
    const assuntoParam = query.get('assunto');
    const interesseParam = query.get('interesse');
    if (assuntoParam && assuntoSelect) {
      const option = [...assuntoSelect.options].find(item => item.text.trim().toLowerCase() === assuntoParam.trim().toLowerCase());
      if (option) assuntoSelect.value = option.value;
    }
    if (interesseParam && interesseSelect) {
      const option = [...interesseSelect.options].find(item => item.text.trim().toLowerCase().startsWith(interesseParam.trim().toLowerCase()));
      if (option) interesseSelect.value = option.value;
    }
    const status = document.querySelector('#formStatus');
    const waLink = document.querySelector('#sendWhatsApp');
    const mailLink = document.querySelector('#sendEmail');
    form.addEventListener('reset', () => status.classList.remove('show'));
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const fields = [
        ['Pedido', data.get('assunto')],
        ['Nome', data.get('nome')],
        ['Telefone', data.get('telefone')],
        ['E-mail', data.get('email') || 'Não indicado'],
        ['Localização', data.get('localizacao') || 'Não indicada'],
        ['Serviço / pacote', data.get('interesse') || 'A definir'],
        ['Descrição', data.get('mensagem')]
      ];
      const message = 'PEDIDO DE INFORMAÇÕES — DOFATIMA\n\n' + fields.map(([label, value]) => `${label}: ${value}`).join('\n');
      const encoded = encodeURIComponent(message);
      waLink.href = `https://wa.me/244949369477?text=${encoded}`;
      const subject = encodeURIComponent(`Pedido de informações — ${data.get('assunto')} | ${data.get('nome')}`);
      mailLink.href = `mailto:dofatimaconstrucoes@gmail.com?subject=${subject}&body=${encoded}`;
      status.classList.add('show');
      status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  const filters = document.querySelectorAll('[data-filter]');
  const galleryCards = document.querySelectorAll('[data-category]');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    galleryCards.forEach(card => card.hidden = !(filter === 'todos' || card.dataset.category === filter));
  }));
})();

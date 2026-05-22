// MovArt Pilates — shared header & footer
// Renders into [data-mv-header] and [data-mv-footer] slots on each page.
// The current page sets its slug via <body data-page="...">

(function () {
  const NAV = [
    { slug: 'index',         label: 'Início',       href: 'index.html' },
    { slug: 'sobre',         label: 'Sobre',        href: 'sobre.html' },
    { slug: 'modalidades',   label: 'Modalidades',  href: 'modalidades.html' },
    { slug: 'equipe',        label: 'Equipe',       href: 'equipe.html' },
    { slug: 'estudio',       label: 'Estúdio',      href: 'estudio.html' },
    { slug: 'horarios',      label: 'Horários',     href: 'horarios.html' },
    { slug: 'blog',          label: 'Diário',       href: 'blog.html' },
    { slug: 'contato',       label: 'Contato',      href: 'contato.html' },
  ];

  const LOGO = `
    <svg viewBox="0 0 100 100" width="32" height="32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill="none" stroke="#84C4AF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="50" cy="22" r="9"/>
        <path d="M50 33 C 38 45, 38 60, 50 70 C 62 60, 62 45, 50 33 Z"/>
        <path d="M28 78 Q 50 90 72 78"/>
      </g>
    </svg>
  `;

  function renderHeader(currentSlug) {
    const navHtml = NAV.map(item => {
      const cls = item.slug === currentSlug ? 'is-active' : '';
      return `<a href="${item.href}" class="${cls}">${item.label}</a>`;
    }).join('');

    return `
      <header class="mv-header">
        <div class="mv-container mv-header__inner">
          <a class="mv-brand" href="index.html" aria-label="MovArt Pilates · Início">
            <span class="mv-brand__icon">${LOGO}</span>
            <span class="mv-brand__name">MovArt <span>Pilates</span></span>
          </a>
          <nav class="mv-nav" aria-label="Navegação principal">${navHtml}</nav>
          <a class="mv-cta" href="sessao-avaliacao.html">Sessão de avaliação <span aria-hidden="true">→</span>
          </a>
        </div>
      </header>
    `;
  }

  function renderFooter() {
    return `
      <footer class="mv-footer">
        <div class="mv-container">
          <div class="mv-footer__grid">
            <div class="mv-footer__col">
              <p class="mv-footer__lead">
                Cada corpo é um <em>estudo de caso.</em>
              </p>
              <p style="font-size:14px; color: var(--mv-fg-70); margin: 0; max-width: 360px;">
                Estúdio de Pilates em Bragança Paulista, com atendimento individualizado e raciocínio clínico aplicado ao movimento.
              </p>
            </div>
            <div class="mv-footer__col">
              <h4>Estúdio</h4>
              <ul>
                <li><a href="sobre.html">Sobre</a></li>
                <li><a href="modalidades.html">Modalidades</a></li>
                <li><a href="equipe.html">Equipe</a></li>
                <li><a href="estudio.html">O espaço</a></li>
              </ul>
            </div>
            <div class="mv-footer__col">
              <h4>Visite</h4>
              <ul>
                <li><a href="horarios.html">Horários</a></li>
                <li><a href="sessao-avaliacao.html">Sessão de avaliação</a></li>
                <li><a href="blog.html">Diário</a></li>
                <li><a href="contato.html">Contato</a></li>
              </ul>
            </div>
            <div class="mv-footer__col">
              <h4>Contato</h4>
              <ul>
                <li>Bragança Paulista — SP</li>
                <li><a href="https://wa.me/" target="_blank" rel="noopener">WhatsApp</a></li>
                <li><a href="https://instagram.com/" target="_blank" rel="noopener">Instagram</a></li>
                <li>contato@movartpilates.com</li>
              </ul>
            </div>
          </div>
          <div class="mv-footer__bottom">
            <span>© ${new Date().getFullYear()} MovArt Pilates · Bragança Paulista</span>
            <span>Movimento com raciocínio clínico</span>
          </div>
        </div>
      </footer>
    `;
  }

  function init() {
    const slug = document.body.getAttribute('data-page') || '';
    const headerSlot = document.querySelector('[data-mv-header]');
    const footerSlot = document.querySelector('[data-mv-footer]');
    if (headerSlot) headerSlot.innerHTML = renderHeader(slug);
    if (footerSlot) footerSlot.innerHTML = renderFooter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

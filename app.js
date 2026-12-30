(() => {
  const D = window.CAMPAIGN_DATA;
  const LOG = window.FOUNDRY_CHAT_LOG || [];
  const viewContainer = document.getElementById('view-container');
  const searchResults = document.getElementById('search-results');
  const searchInput = document.getElementById('global-search');
  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.getElementById('menu-btn');
  const modal = document.getElementById('detail-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = document.getElementById('modal-backdrop');

  let currentSection = 'overview';
  let charFilter = 'all';
  let questFilter = 'all';
  let questCampaignFilter = 'all';
  let catalogCollection = 'all';
  let catalogStatus = 'all';
  let catalogTier = 'all';
  let catalogLocation = 'all';
  let catalogQuery = '';
  let libraryCategory = 'all';
  let libraryQuery = '';
  let rumorFilter = 'all';
  let logFilter = 'all';
  let logSearchQuery = '';
  let logPage = 1;
  let scopedRange = null; // [start, end]
  const LOG_PAGE_SIZE = 75;

  const CATEGORY_LABELS = {
    active_party: 'Compañía Activa',
    allies: 'Aliados y Contactos',
    missing: 'Desaparecidos / Mencionados',
    enemies: 'Enemigos',
    former_party: 'Antiguos Compañeros',
    fallen: 'Caídos'
  };

  const QUEST_LABELS = {
    active: 'Activa',
    pending: 'Pendiente / Rumor',
    completed: 'Completada'
  };

  function esc(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlight(text, q) {
    if (!q) return esc(text);
    const safeQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return esc(text).replace(new RegExp(`(${safeQ})`, 'gi'), '<mark>$1</mark>');
  }

  function openModal(html) {
    modalBody.innerHTML = html;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    bindModalLinks();
  }

  function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  function renderCitationsHtml(lineRanges) {
    if (!lineRanges?.length) return '';
    return `
      <div class="detail-section">
        <h4>Citas en el registro original</h4>
        <div class="filters" style="margin:0;">
          ${lineRanges.map(([s, e]) => `
            <button class="cite-btn" data-jump-lines="${s}-${e}">📜 Líneas ${s}–${e}</button>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderRelatedHtml(relatedIds) {
    if (!relatedIds?.length) return '';
    const chips = relatedIds.map(rid => {
      const ch = D.CHARACTERS.find(c => c.id === rid);
      if (ch) return `<button class="rel-btn" data-open-char="${esc(ch.id)}">👤 ${esc(ch.name)}</button>`;
      const qu = D.QUESTS.find(q => q.id === rid);
      if (qu) return `<button class="rel-btn" data-open-quest="${esc(qu.id)}">⚔ ${esc(qu.title)}</button>`;
      return '';
    }).filter(Boolean).join('');
    if (!chips) return '';
    return `
      <div class="detail-section">
        <h4>Fichas relacionadas</h4>
        <div class="filters" style="margin:0;">${chips}</div>
      </div>
    `;
  }

  function openCharacterDetail(id) {
    const c = D.CHARACTERS.find(x => x.id === id);
    if (!c) return;
    const hasArt = Boolean(c.portrait);
    const factsHtml = c.facts?.length
      ? `<div class="detail-section"><h4>Hechos y pistas conocidas</h4><ul class="facts">${c.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>`
      : '';
    const quotesHtml = c.quotes?.length
      ? `<div class="detail-section"><h4>Lo que dijo en la mesa (citas del chat)</h4><div style="display:flex;flex-direction:column;gap:8px;">${c.quotes.map(qt => `<blockquote class="quote">${esc(qt)}</blockquote>`).join('')}</div></div>`
      : '';

    openModal(`
      <div class="detail-layout ${hasArt ? '' : 'no-art'}">
        ${hasArt ? `<img class="detail-portrait" src="${esc(c.portrait)}" alt="${esc(c.name)}" />` : ''}
        <div>
          <span class="badge ${c.category}" style="margin-bottom:8px;display:inline-block;">${CATEGORY_LABELS[c.category] || c.category}</span>
          <h2 id="modal-title" style="color:var(--gold);margin-bottom:4px;">${esc(c.name)}</h2>
          <div class="role" style="margin-bottom:12px;">${esc(c.role)}</div>
          <p style="margin:0;color:var(--text);">${esc(c.summary)}</p>

          <div class="detail-meta-grid">
            <div class="detail-meta-box"><span>Estado</span>${esc(c.status)}</div>
            <div class="detail-meta-box"><span>Primera mención / encuentro</span>${esc(c.firstSeen)}</div>
            <div class="detail-meta-box"><span>Última vez visto</span>${esc(c.lastSeen)}</div>
            <div class="detail-meta-box"><span>Arco</span>${esc(c.arc)}</div>
          </div>

          ${factsHtml}
          ${quotesHtml}
          ${renderCitationsHtml(c.lineRanges)}
          ${renderRelatedHtml(c.related)}
        </div>
      </div>
    `);
  }

  function getAdventureById(id) {
    return D.ADVENTURES.find(a => a.id === id) || null;
  }

  function openQuestDetail(id) {
    const q = D.QUESTS.find(x => x.id === id);
    if (!q) return;
    const adv = getAdventureById(q.adventureId);
    openModal(`
      <div class="detail-layout no-art">
        <div>
          <span class="badge ${q.status}" style="margin-bottom:8px;display:inline-block;">${QUEST_LABELS[q.status]}</span>
          <h2 id="modal-title" style="color:var(--gold);margin-bottom:8px;">${esc(q.title)}</h2>
          <div class="detail-meta-grid">
            <div class="detail-meta-box"><span>Campaña oficial</span>${adv ? esc(adv.title) : 'Campaña general'}</div>
            <div class="detail-meta-box"><span>Fuente / Encargo</span>${esc(q.giver)}</div>
            <div class="detail-meta-box"><span>Recompensa</span>${esc(q.reward)}</div>
          </div>
          <div class="detail-section"><h4>Resumen</h4><p style="margin:0;">${esc(q.summary)}</p></div>
          <div class="detail-section"><h4>Estado / Siguiente paso</h4><p style="margin:0;">${esc(q.nextStep)}</p></div>
          ${renderCitationsHtml(q.lineRanges)}
          ${renderRelatedHtml(q.related)}
        </div>
      </div>
    `);
  }

  function openRumorDetail(id) {
    const r = D.RUMORS.find(x => x.id === id);
    if (!r) return;
    openModal(`
      <div class="detail-layout no-art">
        <div>
          <span class="badge pending" style="margin-bottom:8px;display:inline-block;">${esc(r.status)}</span>
          <h2 id="modal-title" style="color:var(--gold);margin-bottom:6px;">${esc(r.title)}</h2>
          <div class="role" style="margin-bottom:12px;">Fuente: ${esc(r.source)}</div>
          <p style="margin:0;">${esc(r.summary)}</p>
          ${renderCitationsHtml(r.lineRanges)}
          ${renderRelatedHtml(r.related)}
        </div>
      </div>
    `);
  }

  function openCatalogDetail(id) {
    const item = (D.ADVENTURE_CATALOG || []).find(x => x.id === id);
    if (!item) {
      const lib = (D.MY_LIBRARY || []).find(x => x.id === id);
      if (!lib) return;
      openModal(`
        <div>
          ${lib.image ? `<img class="catalog-modal-cover" src="${esc(lib.image)}" alt="${esc(lib.title)}" />` : ''}
          <div class="catalog-meta" style="margin-bottom:10px;">
            <span class="badge available">${esc(lib.category)}</span>
            <span class="badge">${esc(lib.source)}</span>
          </div>
          <h2 id="modal-title" style="color:var(--gold);margin-bottom:4px;">${esc(lib.title)}</h2>
          <div class="detail-meta-grid" style="margin-top:14px;">
            <div class="detail-meta-box"><span>Categoría</span>${esc(lib.category)}</div>
            <div class="detail-meta-box"><span>Origen</span>${esc(lib.source)}</div>
            <div class="detail-meta-box"><span>Ámbito / Región</span>${esc(lib.region || 'Faerûn')}</div>
          </div>
        </div>
      `);
      return;
    }
    const STATUS_BADGE = {
      completed: ['completed', '✓ Completada'],
      active: ['active', '⚔ En curso'],
      available: ['available', 'Disponible']
    };
    const [cls, lbl] = STATUS_BADGE[item.status] || STATUS_BADGE.available;
    const themesHtml = item.themes?.length
      ? `<div class="detail-section"><h4>Temáticas</h4><div class="tags">${item.themes.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div></div>`
      : '';
    const questsBtn = item.adventureId
      ? `<div class="detail-section"><button class="cite-btn" data-open-adv-quests="${esc(item.adventureId)}">⚔ Ver misiones de esta campaña →</button></div>`
      : '';

    openModal(`
      <div>
        ${item.image ? `<img class="catalog-modal-cover" src="${esc(item.image)}" alt="${esc(item.title)}" />` : ''}
        <div class="catalog-meta" style="margin-bottom:10px;">
          <span class="badge ${cls}">${lbl}</span>
          <span class="badge available">${esc(item.levels)}</span>
        </div>
        <h2 id="modal-title" style="color:var(--gold);margin-bottom:4px;">${esc(item.title)}</h2>
        <div class="role" style="margin-bottom:14px;">${esc(item.collection)}</div>
        <div class="detail-meta-grid">
          <div class="detail-meta-box"><span>Niveles recomendados</span>${esc(item.levels)}</div>
          <div class="detail-meta-box"><span>Localización / Ciudad</span>${esc(item.location || item.region || 'Faerûn')}</div>
          <div class="detail-meta-box"><span>Región</span>${esc(item.locationGroup || item.region || 'Faerûn')}</div>
          ${item.durationHours ? `<div class="detail-meta-box"><span>Duración aprox.</span>~${esc(item.durationHours)} h</div>` : ''}
        </div>
        ${item.intro ? `<div class="detail-section"><h4>Introducción</h4><p style="margin:0;">${esc(item.intro)}</p></div>` : ''}
        ${themesHtml}
        ${questsBtn}
      </div>
    `);
  }

  function openAdventureDetail(id) {
    const a = D.ADVENTURES.find(x => x.id === id);
    if (!a) return;
    openModal(`
      <div class="detail-layout">
        <img class="detail-portrait" src="${esc(a.image)}" alt="${esc(a.title)}" />
        <div>
          <span class="badge ${a.status.split(' ')[0]}" style="margin-bottom:8px;display:inline-block;">${esc(a.status)}</span>
          <h2 id="modal-title" style="color:var(--gold);margin-bottom:6px;">${esc(a.title)}</h2>
          <div class="detail-meta-grid">
            <div class="detail-meta-box"><span>Fechas</span>${esc(a.dates)}</div>
            <div class="detail-meta-box"><span>Región</span>${esc(a.region)}</div>
          </div>
          <div class="detail-section"><h4>Hitos y resumen</h4><p style="margin:0;">${esc(a.highlight)}</p></div>
          <div class="detail-section">
            <button class="cite-btn" data-open-adv-quests="${esc(a.id)}">⚔ Ver misiones de esta campaña →</button>
          </div>
          ${renderCitationsHtml(a.lineRanges)}
        </div>
      </div>
    `);
  }

  function openGenericDetail(title, subtitle, body, lineRanges = []) {
    openModal(`
      <div class="detail-layout no-art">
        <div>
          <h2 id="modal-title" style="color:var(--gold);margin-bottom:6px;">${esc(title)}</h2>
          <div class="role" style="margin-bottom:14px;">${esc(subtitle)}</div>
          <p style="margin:0;">${esc(body)}</p>
          ${renderCitationsHtml(lineRanges)}
        </div>
      </div>
    `);
  }

  function jumpToLogLines(start, end) {
    closeModal();
    scopedRange = [start, end];
    logFilter = 'all';
    logSearchQuery = '';
    switchSection('log');
  }

  function bindModalLinks() {
    modalBody.querySelectorAll('[data-open-char]').forEach(el => {
      el.addEventListener('click', () => openCharacterDetail(el.dataset.openChar));
    });
    modalBody.querySelectorAll('[data-open-quest]').forEach(el => {
      el.addEventListener('click', () => openQuestDetail(el.dataset.openQuest));
    });
    modalBody.querySelectorAll('[data-open-adv-quests]').forEach(el => {
      el.addEventListener('click', () => {
        const advId = el.dataset.openAdvQuests;
        closeModal();
        questFilter = 'all';
        questCampaignFilter = advId;
        switchSection('quests');
      });
    });
    modalBody.querySelectorAll('[data-jump-lines]').forEach(el => {
      el.addEventListener('click', () => {
        const [s, e] = el.dataset.jumpLines.split('-').map(Number);
        jumpToLogLines(s, e);
      });
    });
  }

  function renderCharacterCard(c, q = '') {
    const avatarHtml = c.portrait
      ? `<img class="avatar" src="${esc(c.portrait)}" alt="${esc(c.name)}" onerror="this.style.display='none'" />`
      : '';
    const firstQuote = c.quotes?.length
      ? `<blockquote class="quote">${highlight(c.quotes[0], q)}</blockquote>`
      : '';
    return `
      <article class="card clickable" data-open-char="${esc(c.id)}">
        <div class="card-top">
          <div class="card-head-left">
            ${avatarHtml}
            <div>
              <h3>${highlight(c.name, q)}</h3>
              <div class="role">${highlight(c.role, q)}</div>
            </div>
          </div>
          <span class="badge ${c.category}">${CATEGORY_LABELS[c.category] || c.category}</span>
        </div>
        <p>${highlight(c.summary, q)}</p>
        ${firstQuote}
        <div class="meta-row">
          <strong>Última vez:</strong> ${highlight(c.lastSeen, q)}
          <div class="card-hint">Pulsa para ampliar ficha, citas y enlaces →</div>
        </div>
      </article>
    `;
  }

  function renderOverview() {
    const m = D.CAMPAIGN_META;
    const activeParty = D.CHARACTERS.filter(c => c.category === 'active_party');
    const activeQuests = D.QUESTS.filter(q => q.status === 'active');

    return `
      <section class="hero">
        <img src="assets/official/hero-phandalin.webp" alt="Phandalin y la Costa de la Espada" onerror="this.style.display='none'" />
        <div class="hero-overlay">
          <h1>${esc(m.title)}</h1>
          <p>${esc(m.subtitle)} · ${esc(m.partyLevelSummary)}</p>
        </div>
      </section>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Fecha en Faerûn</div>
          <div class="stat-value">${esc(m.currentDateHarptos)}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Ubicación actual</div>
          <div class="stat-value">${esc(m.currentLocation)}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Última sesión</div>
          <div class="stat-value">${esc(m.lastSessionDate)}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Archivo completo</div>
          <div class="stat-value">${D.CHARACTERS.length} personajes · ${LOG.length} líneas de chat</div>
        </div>
      </div>

      <div class="callout">
        <h3>Dónde lo dejasteis exactamente</h3>
        <p>${esc(m.immediateSituation)}</p>
      </div>

      <div class="section-header">
        <h2>Compañía Activa</h2>
      </div>
      <div class="cards-grid" style="margin-bottom: 28px;">
        ${activeParty.map(c => renderCharacterCard(c)).join('')}
      </div>

      <div class="section-header">
        <h2>Misiones Activas</h2>
      </div>
      <div class="cards-grid">
        ${activeQuests.map(q => `
          <article class="card clickable" data-open-quest="${esc(q.id)}">
            <div class="card-top">
              <h3>${esc(q.title)}</h3>
              <span class="badge active">Activa</span>
            </div>
            <div class="role">Encargo: ${esc(q.giver)}</div>
            <p>${esc(q.summary)}</p>
            <div class="meta-row">
              <strong>Siguiente paso:</strong> ${esc(q.nextStep)}
              <div class="card-hint">Pulsa para ampliar →</div>
            </div>
          </article>
        `).join('')}
      </div>
    `;
  }

  function renderCharacters() {
    const filters = [
      ['all', 'Todos'],
      ['active_party', 'Compañía Activa'],
      ['allies', 'Aliados y Contactos'],
      ['missing', 'Desaparecidos / Mencionados'],
      ['enemies', 'Enemigos'],
      ['former_party', 'Antiguos Compañeros'],
      ['fallen', 'Caídos']
    ];
    const items = charFilter === 'all'
      ? D.CHARACTERS
      : D.CHARACTERS.filter(c => c.category === charFilter);

    return `
      <div class="section-header">
        <h2>Personajes, PNJs y Citas</h2>
        <span class="role">${items.length} fichas</span>
      </div>
      <div class="filters">
        ${filters.map(([k, lbl]) => `
          <button class="chip ${charFilter === k ? 'active' : ''}" data-char-filter="${k}">${lbl}</button>
        `).join('')}
      </div>
      <div class="cards-grid">
        ${items.map(c => renderCharacterCard(c)).join('')}
      </div>
    `;
  }

  function renderFactions() {
    const factions = D.FACTIONS_RENOWN || [];
    return `
      <div class="section-head">
        <div>
          <h2>Fama y Facciones</h2>
          <p class="section-sub">Reputación pública de Krolin y la Compañía de Faerûn en comunidades y organizaciones de Faerûn (DMG 2024).</p>
        </div>
      </div>
      <div class="grid cards">
        ${factions.map(f => `
          <article class="card">
            <div class="card-top">
              <div>
                <span class="badge">${esc(f.kind)} · ${esc(f.region)}</span>
                <h3 style="margin-top:6px;">${esc(f.name)}</h3>
                <div class="role">${esc(f.rank || 'Sin rango formal')} · Actitud: ${esc(f.attitude)}</div>
              </div>
              <div class="meta-pill">Fama ${esc(String(f.renownParty ?? 0))}</div>
            </div>
            <p class="card-summary">${esc(f.summary)}</p>
            <div class="detail-meta-grid" style="margin-top:8px;">
              <div class="detail-meta-box"><span>Compañía de Faerûn</span>${esc(String(f.renownParty ?? 0))}</div>
              <div class="detail-meta-box"><span>Krolin (Individual)</span>${esc(String(f.renownKrolin ?? 0))}</div>
            </div>
            ${f.unlockedPerks?.length ? `
              <div class="detail-section" style="margin-top:10px;">
                <h4>Beneficios y reconocimientos</h4>
                <ul class="facts">${f.unlockedPerks.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
              </div>
            ` : ''}
            ${f.history?.length ? `
              <div class="detail-section" style="margin-top:10px;">
                <h4>Historial de reputación</h4>
                <ul class="facts">${f.history.map(h => `<li><strong>${esc(h.date)} (${esc(h.delta)})</strong>: ${esc(h.note)}</li>`).join('')}</ul>
              </div>
            ` : ''}
          </article>
        `).join('')}
      </div>
    `;
  }

  function renderQuests() {
    const filters = [
      ['all', 'Todas'],
      ['active', 'Activas'],
      ['pending', 'Pendientes'],
      ['completed', 'Completadas']
    ];
    const campaignFilters = [
      { id: 'all', label: 'Todas las campañas' },
      ...D.ADVENTURES.map(a => ({ id: a.id, label: `${a.title} (${a.status})` }))
    ];
    const items = D.QUESTS.filter(q => {
      const okStatus = questFilter === 'all' || q.status === questFilter;
      const okCampaign = questCampaignFilter === 'all' || q.adventureId === questCampaignFilter;
      return okStatus && okCampaign;
    });

    return `
      <div class="section-header">
        <h2>Misiones</h2>
        <span class="role">${items.length} misiones</span>
      </div>
      <div class="filters" style="margin-bottom:8px;">
        ${filters.map(([k, lbl]) => `
          <button class="chip ${questFilter === k ? 'active' : ''}" data-quest-filter="${k}">${lbl}</button>
        `).join('')}
      </div>
      <div class="filters">
        ${campaignFilters.map(cf => `
          <button class="chip ${questCampaignFilter === cf.id ? 'active' : ''}" data-quest-campaign-filter="${esc(cf.id)}">📖 ${esc(cf.label)}</button>
        `).join('')}
      </div>
      <div class="cards-grid">
        ${items.length ? items.map(q => {
          const adv = getAdventureById(q.adventureId);
          return `
          <article class="card clickable" data-open-quest="${esc(q.id)}">
            <div class="card-top">
              <h3>${esc(q.title)}</h3>
              <span class="badge ${q.status}">${QUEST_LABELS[q.status]}</span>
            </div>
            <div class="role">${adv ? `📖 ${esc(adv.title)} · ` : ''}Fuente: ${esc(q.giver)} · Recompensa: ${esc(q.reward)}</div>
            <p>${esc(q.summary)}</p>
            <div class="meta-row">
              <strong>Estado / Siguiente paso:</strong> ${esc(q.nextStep)}
              <div class="card-hint">Pulsa para ampliar →</div>
            </div>
          </article>
        `;
        }).join('') : '<div class="card"><p style="margin:0;color:var(--text-muted);">No hay misiones que coincidan con esta combinación de estado y campaña.</p></div>'}
      </div>
    `;
  }

  function renderRumors() {
    const filters = [
      ['all', 'Todas'],
      ['Comprobada', 'Comprobadas'],
      ['Testimonio', 'Testimonios'],
      ['Indicio', 'Indicios'],
      ['Sin verificar', 'Sin verificar']
    ];
    const items = rumorFilter === 'all'
      ? D.RUMORS
      : D.RUMORS.filter(r => r.status === rumorFilter);

    return `
      <div class="section-header">
        <h2>Pistas y Rumores</h2>
        <span class="role">${items.length} entradas</span>
      </div>
      <div class="filters">
        ${filters.map(([k, lbl]) => `
          <button class="chip ${rumorFilter === k ? 'active' : ''}" data-rumor-filter="${k}">${lbl}</button>
        `).join('')}
      </div>
      <div class="cards-grid">
        ${items.map(r => `
          <article class="card clickable" data-open-rumor="${esc(r.id)}">
            <div class="card-top">
              <h3>${esc(r.title)}</h3>
              <span class="badge pending">${esc(r.status)}</span>
            </div>
            <div class="role">Fuente: ${esc(r.source)}</div>
            <p>${esc(r.summary)}</p>
            <div class="card-hint">Pulsa para ver citas en el chat →</div>
          </article>
        `).join('')}
      </div>
    `;
  }

  function renderCatalog() {
    const all = D.ADVENTURE_CATALOG || [];
    const STATUS_BADGE = {
      completed: ['completed', '✓ Completada'],
      active: ['active', '⚔ En curso'],
      available: ['available', 'Disponible']
    };
    const LOCATION_GROUPS = [
      'Costa de la Espada',
      'Puerta de Baldur',
      'Valle del Viento Helado',
      'Los Valles (Dalelands)',
      'Islas Moonshae',
      'Calimshan',
      'Otras regiones de Faerûn',
      'Otros mundos / Planos'
    ];
    const q = catalogQuery.trim().toLowerCase();
    const items = all.filter(item => {
      const okCol = catalogCollection === 'all' || item.collection === catalogCollection;
      const okSt = catalogStatus === 'all' || item.status === catalogStatus;
      const okLoc = catalogLocation === 'all' || item.locationGroup === catalogLocation;
      const okQuery = !q ||
        item.title.toLowerCase().includes(q) ||
        (item.location || '').toLowerCase().includes(q) ||
        (item.locationGroup || '').toLowerCase().includes(q);
      let okTier = true;
      if (catalogTier === '1-4') okTier = item.levelMin <= 4;
      else if (catalogTier === '5-10') okTier = item.levelMax >= 5 && item.levelMin <= 10;
      else if (catalogTier === '11-20') okTier = item.levelMax >= 11;
      return okCol && okSt && okLoc && okQuery && okTier;
    });

    const completedCount = all.filter(x => x.status === 'completed').length;
    const activeCount = all.filter(x => x.status === 'active').length;

    return `
      <div class="section-header">
        <h2>Catálogo de Aventuras</h2>
        <span class="role">${items.length} de ${all.length} aventuras · ${completedCount} completadas · ${activeCount} en curso</span>
      </div>
      <div class="filters" style="margin-bottom:8px;">
        <button class="chip ${catalogCollection === 'all' ? 'active' : ''}" data-cat-col="all">Todo el catálogo</button>
        <button class="chip ${catalogCollection === 'Campañas y Aventuras' ? 'active' : ''}" data-cat-col="Campañas y Aventuras">Campañas y Aventuras</button>
        <button class="chip ${catalogCollection === 'Adventures in Faerûn' ? 'active' : ''}" data-cat-col="Adventures in Faerûn">Adventures in Faerûn</button>
        <button class="chip ${catalogCollection === 'D&D Beyond Drops' ? 'active' : ''}" data-cat-col="D&D Beyond Drops">D&D Beyond Drops</button>
        <button class="chip ${catalogCollection === 'Encuentros Gratuitos' ? 'active' : ''}" data-cat-col="Encuentros Gratuitos">Encuentros Gratuitos</button>
      </div>
      <div class="filters" style="margin-bottom:8px;">
        <button class="chip ${catalogStatus === 'all' ? 'active' : ''}" data-cat-st="all">Todos los estados</button>
        <button class="chip ${catalogStatus === 'completed' ? 'active' : ''}" data-cat-st="completed">✓ Completadas</button>
        <button class="chip ${catalogStatus === 'active' ? 'active' : ''}" data-cat-st="active">⚔ En curso</button>
        <button class="chip ${catalogStatus === 'available' ? 'active' : ''}" data-cat-st="available">Disponibles</button>
      </div>
      <div class="filters" style="margin-bottom:8px;">
        <button class="chip ${catalogTier === 'all' ? 'active' : ''}" data-cat-tier="all">Todos los niveles</button>
        <button class="chip ${catalogTier === '1-4' ? 'active' : ''}" data-cat-tier="1-4">Niveles 1–4</button>
        <button class="chip ${catalogTier === '5-10' ? 'active' : ''}" data-cat-tier="5-10">Niveles 5–10</button>
        <button class="chip ${catalogTier === '11-20' ? 'active' : ''}" data-cat-tier="11-20">Niveles 11–20</button>
      </div>
      <div class="filters" style="margin-bottom:10px;">
        <button class="chip ${catalogLocation === 'all' ? 'active' : ''}" data-cat-loc="all">📍 Todas las regiones</button>
        ${LOCATION_GROUPS.map(lg => `
          <button class="chip ${catalogLocation === lg ? 'active' : ''}" data-cat-loc="${esc(lg)}">${esc(lg)}</button>
        `).join('')}
      </div>
      <div class="log-controls" style="margin-bottom:16px;">
        <input type="search" id="catalog-city-input" placeholder="Filtrar por ciudad, lugar o título (ej. Waterdeep, Leilon, Phandalin, Myth Drannor)..." value="${esc(catalogQuery)}" style="flex:1;min-width:240px;" />
      </div>
      <div class="catalog-grid">
        ${items.length ? items.map(item => {
          const [cls, lbl] = STATUS_BADGE[item.status] || STATUS_BADGE.available;
          const coverHtml = item.image
            ? `<img class="catalog-cover" src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy" onerror="this.style.display='none'" />`
            : `<div class="catalog-cover-placeholder">${esc(item.levels)}</div>`;
          const questBtn = item.adventureId
            ? `<button class="cite-btn" style="margin-top:auto;align-self:flex-start;" data-jump-adv-quests="${esc(item.adventureId)}">⚔ Ver misiones →</button>`
            : '';
          return `
            <article class="catalog-card clickable" data-open-catalog="${esc(item.id)}">
              ${coverHtml}
              <div class="catalog-body">
                <div class="catalog-meta">
                  <span class="badge ${cls}">${lbl}</span>
                  <span class="badge available">${esc(item.levels)}</span>
                </div>
                <h3>${esc(item.title)}</h3>
                <div class="role">${esc(item.collection)}</div>
                <div class="role" style="color:var(--text);">📍 ${esc(item.location || item.region || 'Faerûn')}</div>
                <div class="card-hint" style="margin-top:auto;">Pulsa para ver portada e info →</div>
                ${questBtn}
              </div>
            </article>
          `;
        }).join('') : '<div class="card"><p style="margin:0;color:var(--text-muted);">No hay aventuras que coincidan con esos filtros.</p></div>'}
      </div>
    `;
  }

  function renderLibrary() {
    const all = D.MY_LIBRARY || [];
    const CATEGORIES = [
      'Manuales y Reglas',
      'Escenarios y Suplementos',
      'Bestiarios',
      'Aventuras y Campañas'
    ];
    const q = libraryQuery.trim().toLowerCase();
    const items = all.filter(item => {
      const okCat = libraryCategory === 'all' || item.category === libraryCategory;
      const okQuery = !q ||
        item.title.toLowerCase().includes(q) ||
        (item.source || '').toLowerCase().includes(q) ||
        (item.region || '').toLowerCase().includes(q) ||
        (item.category || '').toLowerCase().includes(q);
      return okCat && okQuery;
    });

    return `
      <div class="section-header">
        <h2>Mi Biblioteca</h2>
        <span class="role">${items.length} de ${all.length} libros, módulos y recursos</span>
      </div>
      <div class="filters" style="margin-bottom:10px;">
        <button class="chip ${libraryCategory === 'all' ? 'active' : ''}" data-lib-cat="all">Todo (${all.length})</button>
        ${CATEGORIES.map(cat => {
          const count = all.filter(x => x.category === cat).length;
          return count ? `<button class="chip ${libraryCategory === cat ? 'active' : ''}" data-lib-cat="${esc(cat)}">${esc(cat)} (${count})</button>` : '';
        }).join('')}
      </div>
      <div class="log-controls" style="margin-bottom:16px;">
        <input type="search" id="library-search-input" placeholder="Buscar en Mi Biblioteca (ej. Monster Manual, Baldur, Phandelver, Mapas)..." value="${esc(libraryQuery)}" style="flex:1;min-width:240px;" />
      </div>
      <div class="catalog-grid">
        ${items.length ? items.map(item => {
          const coverHtml = item.image
            ? `<img class="catalog-cover" src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy" onerror="this.style.display='none'" />`
            : `<div class="catalog-cover-placeholder">${esc(item.category)}</div>`;
          return `
            <article class="catalog-card clickable" data-open-catalog="${esc(item.id)}">
              ${coverHtml}
              <div class="catalog-body">
                <div class="catalog-meta">
                  <span class="badge available">${esc(item.category)}</span>
                  <span class="badge">${esc(item.source)}</span>
                </div>
                <h3>${esc(item.title)}</h3>
                <div class="role" style="color:var(--text);">📍 ${esc(item.region || 'Faerûn')}</div>
                <div class="card-hint" style="margin-top:auto;">Pulsa para ver portada e info →</div>
              </div>
            </article>
          `;
        }).join('') : '<div class="card"><p style="margin:0;color:var(--text-muted);">No hay elementos que coincidan con esos filtros.</p></div>'}
      </div>
    `;
  }

  function renderAdventures() {
    return `
      <div class="section-header">
        <h2>Aventuras Jugadas e Hitos</h2>
      </div>
      ${D.ADVENTURES.map(a => `
        <article class="adv-card clickable" data-open-adv="${esc(a.id)}">
          <img src="${esc(a.image)}" alt="${esc(a.title)}" onerror="this.style.display='none'" />
          <div class="adv-body">
            <div class="card-top">
              <h3>${esc(a.title)}</h3>
              <span class="badge ${a.status.split(' ')[0]}">${esc(a.status)}</span>
            </div>
            <div class="role">${esc(a.dates)} · ${esc(a.region)}</div>
            <p>${esc(a.highlight)}</p>
            <div class="card-hint">Pulsa para ampliar y ver citas →</div>
          </div>
        </article>
      `).join('')}
    `;
  }

  function renderTimeline() {
    return `
      <div class="section-header">
        <h2>Cronología de la Campaña</h2>
      </div>
      <div class="timeline">
        ${D.TIMELINE.map((t, idx) => `
          <article class="tl-item">
            <div class="tl-date">${esc(t.day)} · ${esc(t.harptos)}</div>
            <h3>${esc(t.title)}</h3>
            <p>${esc(t.text)}</p>
            ${t.lineRanges?.length ? `
              <div class="filters" style="margin:10px 0 0;">
                ${t.lineRanges.map(([s, e]) => `<button class="cite-btn" data-jump-lines="${s}-${e}">📜 Líneas ${s}–${e}</button>`).join('')}
              </div>
            ` : ''}
          </article>
        `).join('')}
      </div>
    `;
  }

  function renderMapCard(m) {
    return `
      <article class="card">
        <h3>${esc(m.title)}</h3>
        <div class="role">${esc(m.subtitle)}</div>
        <a href="${esc(m.src)}" target="_blank" rel="noopener">
          <img class="map-thumb" src="${esc(m.src)}" alt="${esc(m.title)}" loading="lazy" />
        </a>
      </article>
    `;
  }

  function renderLocations() {
    const officialMaps = [
      { title: "Faerûn (Reinos Olvidados · 8K)", subtitle: "Mapa general completo con lugares y regiones", src: "assets/official/maps/map-faerun-general.webp" },
      { title: "Costa de la Espada (Oficial)", subtitle: "Ciudades y rutas de la Costa de la Espada", src: "assets/official/maps/map-sword-coast-player.jpg" },
      { title: "El Norte (The North)", subtitle: "Mapa oficial para jugadores", src: "assets/official/maps/map-the-north-player.jpg" },
      { title: "Región de Phandalin", subtitle: "Costa de la Espada y Sendero de Triboar", src: "assets/official/map-region.webp" },
      { title: "Phandalin", subtitle: "Mapa oficial del pueblo", src: "assets/official/map-phandalin.webp" },
      { title: "Puerta de Baldur (Baldur's Gate)", subtitle: "Mapa urbano para jugadores", src: "assets/official/maps/map-baldurs-gate.jpg" },
      { title: "Isla de la Tempestad", subtitle: "Costa de la Espada · Mapa general", src: "assets/official/maps/map-stormwreck-isle.jpg" },
      { title: "Candlekeep", subtitle: "Fortaleza-biblioteca · Mapa limpio", src: "assets/official/maps/map-candlekeep.webp" },
      { title: "Los Valles (The Dalelands)", subtitle: "Mapa regional limpio", src: "assets/official/maps/map-dalelands.webp" },
      { title: "Valle del Viento Helado (Icewind Dale)", subtitle: "Mapa regional limpio", src: "assets/official/maps/map-icewind-dale.webp" },
      { title: "Bryn Shander", subtitle: "Diez Ciudades · Mapa limpio", src: "assets/official/maps/map-bryn-shander.webp" },
      { title: "Calimshan", subtitle: "Mapa regional limpio", src: "assets/official/maps/map-calimshan.webp" },
      { title: "Calimport", subtitle: "Mapa urbano limpio", src: "assets/official/maps/map-calimport.webp" },
      { title: "Islas Moonshae", subtitle: "Mapa regional limpio", src: "assets/official/maps/map-moonshae-isles.webp" }
    ];

    const visitedVttMaps = [
      { title: "00a. Cueva de los Kóbolds (Dagger Danger)", subtitle: "Cuevas del Caos · Tierras Fronterizas", src: "assets/official/maps/vtt-00a-kobold-cave.jpg" },
      { title: "00b. Madrigueras Goblin (Goblin Trouble)", subtitle: "Cuevas del Caos · Tierras Fronterizas", src: "assets/official/maps/vtt-00b-goblin-warrens.jpg" },
      { title: "01. Emboscada Goblin", subtitle: "Sendero de Triboar · Día", src: "assets/official/maps/vtt-01-goblin-ambush.webp" },
      { title: "02. Guarida de Cragmaw", subtitle: "Cavernas tras la emboscada · Día", src: "assets/official/maps/vtt-02-cragmaw-hideout.webp" },
      { title: "03. Guarida de los Capas Rojas", subtitle: "Sótanos de la Mansión Tresendar", src: "assets/official/maps/vtt-03-redbrand-hideout.webp" },
      { title: "04. Pozo del Viejo Búho", subtitle: "Ruinas netherinas · Día", src: "assets/official/maps/vtt-04-old-owl-well.webp" },
      { title: "05. Ruinas de Thundertree", subtitle: "Aldea abandonada · Día", src: "assets/official/maps/vtt-05-thundertree.webp" },
      { title: "06. Wyvern Tor (Tormentón del Guiverno)", subtitle: "Peñasco y cueva · Día", src: "assets/official/maps/vtt-06-wyvern-tor.webp" },
      { title: "07. Castillo de Cragmaw", subtitle: "Bosque de Neverwinter · Día", src: "assets/official/maps/vtt-07-cragmaw-castle.webp" },
      { title: "08. Cueva del Eco de las Olas", subtitle: "Templo de Dumathoin y minas", src: "assets/official/maps/vtt-08-wave-echo-cave.webp" }
    ];

    return `
      <div class="section-header">
        <h2>Atlas Interactivo de Faerûn</h2>
        <a class="cite-btn" href="https://www.aidedd.org/atlas/faerun" target="_blank" rel="noopener">Abrir a pantalla completa ↗</a>
      </div>
      <div class="card" style="padding:10px;margin-bottom:24px;">
        <iframe
          src="https://www.aidedd.org/atlas/faerun"
          title="Atlas Interactivo de Faerûn (AideDD)"
          style="width:100%;height:640px;border:0;border-radius:8px;background:#0d0f14;"
          loading="lazy"
          referrerpolicy="no-referrer"
        ></iframe>
      </div>
      <div class="section-header">
        <h2>Mapas Oficiales y Atlas (Sin Spoilers)</h2>
      </div>
      <div class="cards-grid" style="margin-bottom:24px;">
        ${officialMaps.map(renderMapCard).join('')}
      </div>
      <div class="section-header">
        <h2>Escenarios y Mapas VTT Visitados</h2>
      </div>
      <div class="cards-grid" style="margin-bottom:24px;">
        ${visitedVttMaps.map(renderMapCard).join('')}
      </div>
      <div class="section-header">
        <h2>Lugares Visitados y Mencionados</h2>
      </div>
      <div class="cards-grid">
        ${D.LOCATIONS.map((l, idx) => `
          <article class="card clickable" data-open-loc="${idx}">
            <h3>${esc(l.name)}</h3>
            <div class="role">${esc(l.region)}</div>
            <p>${esc(l.note)}</p>
            <div class="card-hint">Pulsa para ampliar →</div>
          </article>
        `).join('')}
      </div>
    `;
  }

  function renderLoot() {
    return `
      <div class="section-header">
        <h2>Botín Notable y Objetos Clave</h2>
      </div>
      <div class="cards-grid">
        ${D.LOOT_AND_CLUES.map((i, idx) => `
          <article class="card clickable" data-open-loot="${idx}">
            <div class="card-top">
              <h3>${esc(i.name)}</h3>
              <span class="badge allies">${esc(i.type)}</span>
            </div>
            <p>${esc(i.note)}</p>
            <div class="card-hint">Pulsa para ampliar →</div>
          </article>
        `).join('')}
      </div>
    `;
  }

  function renderLog() {
    if (scopedRange) {
      const [s, e] = scopedRange;
      const padS = Math.max(1, s - 3);
      const padE = Math.min(LOG.length, e + 3);
      const slice = LOG.filter(row => row.n >= padS && row.n <= padE);
      return `
        <div class="section-header">
          <h2>Cita abierta · Líneas ${s}–${e}</h2>
          <button class="cite-btn" id="clear-scope">Ver registro completo (${LOG.length} líneas)</button>
        </div>
        <div class="log-list">
          ${slice.map(row => `
            <div class="log-row ${row.n >= s && row.n <= e ? 'highlight-line' : ''}">
              <div class="log-num">ℓ ${row.n}</div>
              <div class="log-text">${esc(row.raw)}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    const q = logSearchQuery.trim().toLowerCase();
    const filtered = LOG.filter(row => {
      if (logFilter !== 'all' && row.kind !== logFilter) return false;
      if (q && !row.raw.toLowerCase().includes(q)) return false;
      return true;
    });
    const totalPages = Math.max(1, Math.ceil(filtered.length / LOG_PAGE_SIZE));
    if (logPage > totalPages) logPage = totalPages;
    const startIdx = (logPage - 1) * LOG_PAGE_SIZE;
    const pageRows = filtered.slice(startIdx, startIdx + LOG_PAGE_SIZE);

    const filters = [
      ['all', 'Todo'],
      ['narration', 'Narración'],
      ['chat', 'Diálogo / Jugador'],
      ['roll', 'Tiradas / Combate'],
      ['meta', 'Sesión / Meta']
    ];

    return `
      <div class="section-header">
        <h2>Registro original de Foundry</h2>
        <span class="role">${filtered.length} de ${LOG.length} líneas</span>
      </div>
      <div class="log-controls">
        <input class="log-search" id="log-search-input" type="search" value="${esc(logSearchQuery)}" placeholder="Filtrar dentro del chat original (ej. Barthen, Tomas, Illefarn)..." />
        <div class="filters" style="margin:0;">
          ${filters.map(([k, lbl]) => `
            <button class="chip ${logFilter === k ? 'active' : ''}" data-log-filter="${k}">${lbl}</button>
          `).join('')}
        </div>
      </div>
      <div class="log-list">
        ${pageRows.map(row => `
          <div class="log-row">
            <div class="log-num">ℓ ${row.n}</div>
            <div class="log-text">${q ? highlight(row.raw, logSearchQuery.trim()) : esc(row.raw)}</div>
          </div>
        `).join('')}
      </div>
      <div class="pager">
        <button class="chip" id="log-prev" ${logPage <= 1 ? 'disabled' : ''}>← Anterior</button>
        <span class="role">Página ${logPage} de ${totalPages}</span>
        <button class="chip" id="log-next" ${logPage >= totalPages ? 'disabled' : ''}>Siguiente →</button>
      </div>
    `;
  }

  function switchSection(sec) {
    currentSection = sec;
    document.querySelectorAll('.nav-item').forEach(b => {
      b.classList.toggle('active', b.dataset.section === sec);
    });
    searchInput.value = '';
    searchResults.classList.add('hidden');
    viewContainer.classList.remove('hidden');
    sidebar.classList.remove('open');
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function render() {
    const views = {
      overview: renderOverview,
      characters: renderCharacters,
      factions: renderFactions,
      quests: renderQuests,
      rumors: renderRumors,
      adventures: renderAdventures,
      catalog: renderCatalog,
      library: renderLibrary,
      timeline: renderTimeline,
      locations: renderLocations,
      loot: renderLoot,
      log: renderLog
    };
    viewContainer.innerHTML = (views[currentSection] || renderOverview)();
    bindDynamicEvents();
  }

  function bindDynamicEvents() {
    document.querySelectorAll('[data-char-filter]').forEach(btn => {
      btn.addEventListener('click', () => { charFilter = btn.dataset.charFilter; render(); });
    });
    document.querySelectorAll('[data-quest-filter]').forEach(btn => {
      btn.addEventListener('click', () => { questFilter = btn.dataset.questFilter; render(); });
    });
    document.querySelectorAll('[data-quest-campaign-filter]').forEach(btn => {
      btn.addEventListener('click', () => { questCampaignFilter = btn.dataset.questCampaignFilter; render(); });
    });
    document.querySelectorAll('[data-cat-col]').forEach(btn => {
      btn.addEventListener('click', () => { catalogCollection = btn.dataset.catCol; render(); });
    });
    document.querySelectorAll('[data-cat-st]').forEach(btn => {
      btn.addEventListener('click', () => { catalogStatus = btn.dataset.catSt; render(); });
    });
    document.querySelectorAll('[data-cat-tier]').forEach(btn => {
      btn.addEventListener('click', () => { catalogTier = btn.dataset.catTier; render(); });
    });
    document.querySelectorAll('[data-cat-loc]').forEach(btn => {
      btn.addEventListener('click', () => { catalogLocation = btn.dataset.catLoc; render(); });
    });
    const catCityEl = document.getElementById('catalog-city-input');
    if (catCityEl) {
      catCityEl.addEventListener('input', e => {
        catalogQuery = e.target.value;
        render();
        const el = document.getElementById('catalog-city-input');
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }
    document.querySelectorAll('[data-lib-cat]').forEach(btn => {
      btn.addEventListener('click', () => { libraryCategory = btn.dataset.libCat; render(); });
    });
    const libSearchEl = document.getElementById('library-search-input');
    if (libSearchEl) {
      libSearchEl.addEventListener('input', e => {
        libraryQuery = e.target.value;
        render();
        const el = document.getElementById('library-search-input');
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }
    document.querySelectorAll('[data-open-catalog]').forEach(el => {
      el.addEventListener('click', () => openCatalogDetail(el.dataset.openCatalog));
    });
    document.querySelectorAll('[data-jump-adv-quests]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        questFilter = 'all';
        questCampaignFilter = btn.dataset.jumpAdvQuests;
        switchSection('quests');
      });
    });
    document.querySelectorAll('[data-rumor-filter]').forEach(btn => {
      btn.addEventListener('click', () => { rumorFilter = btn.dataset.rumorFilter; render(); });
    });
    document.querySelectorAll('[data-log-filter]').forEach(btn => {
      btn.addEventListener('click', () => { logFilter = btn.dataset.logFilter; logPage = 1; render(); });
    });
    document.querySelectorAll('[data-open-char]').forEach(el => {
      el.addEventListener('click', () => openCharacterDetail(el.dataset.openChar));
    });
    document.querySelectorAll('[data-open-quest]').forEach(el => {
      el.addEventListener('click', () => openQuestDetail(el.dataset.openQuest));
    });
    document.querySelectorAll('[data-open-rumor]').forEach(el => {
      el.addEventListener('click', () => openRumorDetail(el.dataset.openRumor));
    });
    document.querySelectorAll('[data-open-adv]').forEach(el => {
      el.addEventListener('click', () => openAdventureDetail(el.dataset.openAdv));
    });
    document.querySelectorAll('[data-open-loc]').forEach(el => {
      const l = D.LOCATIONS[Number(el.dataset.openLoc)];
      if (l) el.addEventListener('click', () => openGenericDetail(l.name, l.region, l.note));
    });
    document.querySelectorAll('[data-open-loot]').forEach(el => {
      const i = D.LOOT_AND_CLUES[Number(el.dataset.openLoot)];
      if (i) el.addEventListener('click', () => openGenericDetail(i.name, i.type, i.note, i.lineRanges));
    });
    document.querySelectorAll('[data-jump-lines]').forEach(el => {
      el.addEventListener('click', () => {
        const [s, e] = el.dataset.jumpLines.split('-').map(Number);
        jumpToLogLines(s, e);
      });
    });

    const clearScope = document.getElementById('clear-scope');
    if (clearScope) clearScope.addEventListener('click', () => { scopedRange = null; render(); });

    const logSearchEl = document.getElementById('log-search-input');
    if (logSearchEl) {
      logSearchEl.addEventListener('input', e => {
        logSearchQuery = e.target.value;
        logPage = 1;
        render();
        const el = document.getElementById('log-search-input');
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }

    const prevBtn = document.getElementById('log-prev');
    if (prevBtn) prevBtn.addEventListener('click', () => { if (logPage > 1) { logPage--; render(); } });

    const nextBtn = document.getElementById('log-next');
    if (nextBtn) nextBtn.addEventListener('click', () => { logPage++; render(); });
  }

  function runSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      searchResults.classList.add('hidden');
      viewContainer.classList.remove('hidden');
      return;
    }

    viewContainer.classList.add('hidden');
    searchResults.classList.remove('hidden');

    const chars = D.CHARACTERS.filter(c =>
      [c.name, c.role, c.summary, c.status, ...(c.facts || []), ...(c.quotes || []), ...(c.tags || [])]
        .join(' ').toLowerCase().includes(q)
    );
    const quests = D.QUESTS.filter(qu =>
      [qu.title, qu.giver, qu.summary, qu.nextStep].join(' ').toLowerCase().includes(q)
    );
    const rumors = D.RUMORS.filter(r =>
      [r.title, r.source, r.summary, r.status].join(' ').toLowerCase().includes(q)
    );
    const locs = D.LOCATIONS.filter(l =>
      [l.name, l.region, l.note].join(' ').toLowerCase().includes(q)
    );
    const loot = D.LOOT_AND_CLUES.filter(i =>
      [i.name, i.type, i.note].join(' ').toLowerCase().includes(q)
    );
    const tl = D.TIMELINE.filter(t =>
      [t.day, t.harptos, t.title, t.text].join(' ').toLowerCase().includes(q)
    );

    const total = chars.length + quests.length + rumors.length + locs.length + loot.length + tl.length;

    searchResults.innerHTML = `
      <div class="section-header">
        <h2>Resultados para «${esc(query.trim())}»</h2>
        <span class="role">${total} coincidencias</span>
      </div>
      ${total === 0 ? '<p class="role">No se encontraron fichas; prueba a buscar en la pestaña «Registro original» para revisar los 2.529 mensajes completos.</p>' : ''}
      ${chars.length ? `<h3 style="margin:16px 0 10px;color:var(--gold);">Personajes (${chars.length})</h3><div class="cards-grid">${chars.map(c => renderCharacterCard(c, query.trim())).join('')}</div>` : ''}
      ${quests.length ? `<h3 style="margin:22px 0 10px;color:var(--gold);">Misiones (${quests.length})</h3><div class="cards-grid">${quests.map(qu => `<article class="card clickable" data-open-quest="${esc(qu.id)}"><h3>${highlight(qu.title, query.trim())}</h3><p>${highlight(qu.summary, query.trim())}</p><div class="meta-row">${highlight(qu.nextStep, query.trim())}</div></article>`).join('')}</div>` : ''}
      ${rumors.length ? `<h3 style="margin:22px 0 10px;color:var(--gold);">Pistas y Rumores (${rumors.length})</h3><div class="cards-grid">${rumors.map(r => `<article class="card clickable" data-open-rumor="${esc(r.id)}"><h3>${highlight(r.title, query.trim())}</h3><p>${highlight(r.summary, query.trim())}</p></article>`).join('')}</div>` : ''}
      ${locs.length ? `<h3 style="margin:22px 0 10px;color:var(--gold);">Lugares (${locs.length})</h3><div class="cards-grid">${locs.map(l => `<article class="card"><h3>${highlight(l.name, query.trim())}</h3><p>${highlight(l.note, query.trim())}</p></article>`).join('')}</div>` : ''}
      ${loot.length ? `<h3 style="margin:22px 0 10px;color:var(--gold);">Botín (${loot.length})</h3><div class="cards-grid">${loot.map(i => `<article class="card"><h3>${highlight(i.name, query.trim())}</h3><p>${highlight(i.note, query.trim())}</p></article>`).join('')}</div>` : ''}
      ${tl.length ? `<h3 style="margin:22px 0 10px;color:var(--gold);">Cronología (${tl.length})</h3><div class="timeline">${tl.map(t => `<article class="tl-item"><div class="tl-date">${esc(t.day)}</div><h3>${highlight(t.title, query.trim())}</h3><p>${highlight(t.text, query.trim())}</p></article>`).join('')}</div>` : ''}
    `;
    bindDynamicEvents();
  }

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.section === 'log') scopedRange = null;
      switchSection(btn.dataset.section);
    });
  });

  menuBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
  searchInput.addEventListener('input', e => runSearch(e.target.value));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
      return;
    }
    if (e.key === '/' && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  render();
})();

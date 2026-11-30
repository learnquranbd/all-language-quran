/**
 * App Nav — drill-down module navigation in the left sidebar.
 *
 * Level 0 shows the primary modules (Quranic Ayah by Subject, Learn, Memorize,
 * Quiz, Audio, Mushaf). Tapping a primary that has children swaps the sidebar to
 * that child list with a back arrow; tapping a leaf switches the matching tab
 * panel (and, for Learn/Memorize, the sub-module or mode) and closes the sidebar
 * on mobile.
 *
 * "Quranic Ayah by Subject" delegates to the legacy tree that js/sidebar-menu.js
 * renders into #legacy-menu (wrapped in #legacy-menu-wrap).
 */

const APP_NAV_PRIMARY = [
  { id: 'dashboard', emoji: '🏠', label: 'dashboard_title', tab: 'dashboard' },
  { id: 'memorize', emoji: '🎙️', label: 'memorize', modes: [
      { mode: 'speech', emoji: '🎙️', label: 'mem_mode_speech' },
      { mode: 'typing', emoji: '⌨️', label: 'mem_mode_typing' },
      { mode: 'arrange', emoji: '🔀', label: 'mem_mode_arrange' },
      { mode: 'record', emoji: '🔴', label: 'mem_mode_record' },
      { href: 'https://quran-hifz-bd.web.app', emoji: '📲', label: 'mem_mode_app' }
    ] },
  { id: 'quran', emoji: '📖', label: 'nav_quran', children: [
      { tab: 'mushaf', emoji: '📗', label: 'mushaf' },
      { tab: 'subject', emoji: '📖', label: 'nav_subject', drill: 'legacy' },
      { tab: 'topics', emoji: '🗂️', label: 'topics_title' },
      { tab: 'mutashabihat', emoji: '🪞', label: 'mutashabihat_title' },
      { tab: 'tadabbur', emoji: '💭', label: 'tadabbur_title' },
      { tab: 'hope', emoji: '🕊️', label: 'hope_title' },
      { tab: 'wordrepeat', emoji: '🔁', label: 'wr_title' },
      { tab: 'sarf', emoji: '🧬', label: 'sarf_title' },
      { tab: 'nuzul', emoji: '🌅', label: 'nuzul_title' },
      { tab: 'places', emoji: '📍', label: 'places_title' },
      { tab: 'quran-duas', emoji: '🤲', label: 'qduas_title' },
      { tab: 'surahnames', emoji: '📛', label: 'sn_title' },
      { tab: 'quiz', emoji: '❓', label: 'quiz' },
      { tab: 'audio', emoji: '🎧', label: 'audio' },
      { tab: 'khatmah', emoji: '📅', label: 'khatmah_title' },
      { tab: 'learn', emoji: '🎓', label: 'learn' },
      { module: 'vocab',       emoji: '📚', label: 'learn_vocab_title' },
      { module: 'kids',        emoji: '🧒', label: 'learn_kids_title' },
      { module: 'handwriting', emoji: '✍️', label: 'hw_title' },
      { tab: 'tajweedlearn', emoji: '🎨', label: 'tj_learn_title' },
      { tab: 'tajweedlearn', drill: 'letters', emoji: '🔤', label: 'tj_nav_letters' }
    ] },
  { id: 'allah', emoji: '☝️', label: 'th_group_allah', children: [
      { tab: 'names', emoji: '✨', label: 'learn_names_title' },
      { tab: 'allah-remembrance', emoji: '📿', label: 'th_allah_remembrance' },
      { tab: 'allah-loves', emoji: '💚', label: 'th_allah_loves' },
      { tab: 'allah-dislikes', emoji: '🚫', label: 'th_allah_dislikes' },
      { tab: 'allah-woe', emoji: '⚠️', label: 'th_allah_woe' },
      { tab: 'allah-curse', emoji: '⛔', label: 'th_allah_curse' },
      { tab: 'allah-gratitude', emoji: '🤲', label: 'th_allah_gratitude' },
      { tab: 'allah-good-opinion', emoji: '🌤️', label: 'th_allah_good_opinion' }
    ] },
  { id: 'themes', emoji: '🧭', label: 'th_group_themes', children: [
      { tab: 'th-o-mankind', emoji: '🌍', label: 'th_th_o_mankind' },
      { tab: 'th-o-believers', emoji: '🤝', label: 'th_th_o_believers' },
      { tab: 'th-sajdah', emoji: '🙇', label: 'th_th_sajdah' },
      { tab: 'th-parables', emoji: '🌳', label: 'th_th_parables' },
      { tab: 'th-resurrection', emoji: '🌅', label: 'th_th_resurrection' },
      { tab: 'th-hereafter', emoji: '♾️', label: 'th_th_hereafter' },
      { tab: 'th-judgement', emoji: '⚖️', label: 'th_th_judgement' },
      { tab: 'th-wrongdoers', emoji: '✋', label: 'th_th_wrongdoers' },
      { tab: 'th-hell', emoji: '🔥', label: 'th_th_hell' },
      { tab: 'th-repentance', emoji: '↩️', label: 'th_th_repentance' },
      { tab: 'th-patience', emoji: '⛰️', label: 'th_th_patience' },
      { tab: 'th-forgiveness', emoji: '🕊️', label: 'th_th_forgiveness' },
      { tab: 'th-paradise', emoji: '🌿', label: 'th_th_paradise' }
    ] },
  { id: 'quranicarabic', emoji: '🔤', label: 'qa_title', tab: 'quranicarabic' },
  { id: 'amal', emoji: '📿', label: 'amal_title', tab: 'amal' },
  { id: 'sawm', emoji: '🌅', label: 'learn_sawm_title', tab: 'sawm' },
  { id: 'hajj', emoji: '🕋', label: 'learn_hajj_title', tab: 'hajj' },
  { id: 'zakat', emoji: '💰', label: 'learn_zakat_title', tab: 'zakat' },
  { id: 'namaz', emoji: '🕌', label: 'learn_salah_title', tab: 'namaz' },
  { id: 'anbiya', emoji: '🕋', label: 'group_prophets', children: [
      { tab: 'prophets', emoji: '📜', label: 'prophets_title' },
      { tab: 'seerah',   emoji: '🌙', label: 'seerah_title' },
      { tab: 'sahaba',   emoji: '🤝', label: 'sahaba_title' }
    ] },
  { id: 'islam', emoji: '💡', label: 'islam_group_title', children: [
      { tab: 'whyislam', emoji: '💡', label: 'whyislam_title' },
      { tab: 'fard',     emoji: '⭐', label: 'islam_fard_title' },
      { tab: 'wajib',    emoji: '🔷', label: 'islam_wajib_title' },
      { tab: 'nafl',     emoji: '✨', label: 'islam_nafl_title' },
      { tab: 'makruh',   emoji: '⚠️', label: 'islam_makruh_title' },
      { tab: 'mustahabb', emoji: '🌟', label: 'islam_mustahabb_title' }
    ] },
  { id: 'resources', emoji: '🔗', label: 'resources_title', tab: 'resources' }
];

class AppNav {
  /* A Memorize entry is an in-app mode, or (with href) an external link opened in a new tab. */
  static modeItem(m) {
    return m.href
      ? { key: m.href, kind: 'link', emoji: m.emoji, label: m.label }
      : { key: m.mode, kind: 'mode', emoji: m.emoji, label: m.label };
  }

  static openLink(url) { window.open(url, '_blank', 'noopener'); }

  constructor() {
    this.root = document.getElementById('app-nav');
    if (!this.root) return;

    this.legacyWrap = document.getElementById('legacy-menu-wrap');
    this.language = (typeof appSettings !== 'undefined' && appSettings)
      ? appSettings.get('language') : 'en';
    this.view = 'primary';        // 'primary' | 'learn' | 'memorize'
    this.activeTab = 'dashboard';
    this.memMode = 'speech';
    this._popupHideTimer = null;

    this._initPopup();
    this.render();

    // Back out of the legacy subject tree
    const legacyBack = document.getElementById('legacy-menu-back');
    if (legacyBack) legacyBack.addEventListener('click', () => this.showPrimary());

    // Memorize in-panel mode buttons
    const modeBar = document.getElementById('memorize-modes');
    if (modeBar) modeBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mmode]');
      if (btn) this.setMemMode(btn.getAttribute('data-mmode'));
    });

    window.addEventListener('settingChanged', (e) => {
      if (e.detail.key === 'language') { this.language = e.detail.value; this.render(); }
    });
    window.addEventListener('tabChanged', (e) => {
      this.activeTab = e.detail.tabId;
      if (this.view === 'primary') this.highlightActive();
      // Drilled child list: re-render so tab/mode children reflect the new
      // active tab instead of keeping a stale highlight. Skip while the
      // legacy subject tree is showing (root hidden) — re-rendering would
      // yank the user out of it.
      else if (this._childCurrent && !this.root.classList.contains('hidden')) {
        this.renderChildren(this._childCurrent, this._childParent);
      }
    });
  }

  _initPopup() {
    this.popup = document.createElement('div');
    this.popup.id = 'app-nav-popup';
    this.popup.className = 'fixed z-[60] hidden rounded-xl bg-white dark:bg-gray-800 shadow-xl border border-gray-200 dark:border-gray-700 p-2 min-w-[200px] max-w-[280px]';
    document.body.appendChild(this.popup);

    this.subPopup = document.createElement('div');
    this.subPopup.id = 'app-nav-sub-popup';
    this.subPopup.className = 'fixed z-[60] hidden rounded-xl bg-white dark:bg-gray-800 shadow-xl border border-gray-200 dark:border-gray-700 p-2 min-w-[200px] max-w-[280px]';
    document.body.appendChild(this.subPopup);

    this.popup.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-popup-child]');
      if (!btn) return;
      this._handlePopupClick(btn);
      this._hidePopup();
    });

    this.popup.addEventListener('mouseenter', () => {
      if (this._popupHideTimer) { clearTimeout(this._popupHideTimer); this._popupHideTimer = null; }
    });

    this.popup.addEventListener('mouseleave', (e) => {
      if (this.subPopup && !this.subPopup.classList.contains('hidden')) return;
      if (e.relatedTarget && this.subPopup && (e.relatedTarget === this.subPopup || this.subPopup.contains(e.relatedTarget))) return;
      this._popupHideTimer = setTimeout(() => this._hidePopup(), 150);
    });

    this.subPopup.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sub-child]');
      if (!btn) return;
      this._handleSubPopupClick(btn);
      this._hidePopup();
    });

    this.subPopup.addEventListener('mouseenter', () => {
      if (this._popupHideTimer) { clearTimeout(this._popupHideTimer); this._popupHideTimer = null; }
    });

    this.subPopup.addEventListener('mouseleave', (e) => {
      if (e.relatedTarget && this.popup && (e.relatedTarget === this.popup || this.popup.contains(e.relatedTarget))) return;
      this._popupHideTimer = setTimeout(() => this._hidePopup(), 150);
    });

    document.addEventListener('click', (e) => {
      if (this.popup && !this.popup.classList.contains('hidden') &&
          !this.popup.contains(e.target) && !this.subPopup.contains(e.target) && !e.target.closest('[data-primary]')) {
        this._hidePopup();
      }
    });

    window.addEventListener('scroll', () => this._hidePopup(), { passive: true });
  }

  _popupItems(primary) {
    if (primary.children) {
      return primary.children.map(c => {
        const hasSub = c.children || c.modes;
        const kind = hasSub ? 'children' : (c.tab ? 'tab' : 'module');
        return { ...c, key: hasSub ? c.id : (c.module || c.tab), kind, drill: c.drill || '' };
      });
    }
    if (primary.modes) {
      return primary.modes.map(m => AppNav.modeItem(m));
    }
    return [];
  }

  _showPopup(btn, primary) {
    if (window.innerWidth < 1024) return;
    const sidebar = document.getElementById('sidebar');
    if (sidebar && sidebar.classList.contains('lg:hidden')) return;
    const items = this._popupItems(primary);
    if (!items.length) return;

    if (this._popupHideTimer) { clearTimeout(this._popupHideTimer); this._popupHideTimer = null; }
    this._hideSubPopup();

    this.popup.innerHTML = items.map(it => {
      const hasSub = it.children || it.modes;
      return `<button data-popup-child="${it.key}" data-popup-kind="${it.kind}" data-popup-drill="${it.drill}"
        class="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-start transition-colors text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 whitespace-nowrap">
        <span class="text-lg leading-none">${it.emoji}</span>
        <span class="flex-1">${this.tt(it.label)}</span>
        ${hasSub ? '<span class="text-gray-400">›</span>' : ''}
      </button>`;
    }).join('');

    const rect = btn.getBoundingClientRect();
    // In RTL the sidebar sits on the right edge, so open the popup to its left.
    if (document.documentElement.dir === 'rtl') {
      this.popup.style.left = '';
      this.popup.style.right = (window.innerWidth - rect.left + 8) + 'px';
    } else {
      this.popup.style.right = '';
      this.popup.style.left = (rect.right + 8) + 'px';
    }
    this.popup.style.top = Math.max(rect.top, 80) + 'px';
    this.popup.classList.remove('hidden');

    this.popup.querySelectorAll('[data-popup-kind="children"]').forEach(subBtn => {
      const key = subBtn.getAttribute('data-popup-child');
      const child = primary.children ? primary.children.find(c => c.id === key) : null;
      if (!child || !(child.children || child.modes)) return;
      subBtn.addEventListener('mouseenter', () => this._showSubPopup(subBtn, child));
      subBtn.addEventListener('mouseleave', (ev) => {
        if (ev.relatedTarget && this.subPopup && (ev.relatedTarget === this.subPopup || this.subPopup.contains(ev.relatedTarget))) return;
        if (this.subPopup && !this.subPopup.classList.contains('hidden')) {
          this._popupHideTimer = setTimeout(() => this._hideSubPopup(), 250);
        }
      });
    });
  }

  _showSubPopup(triggerBtn, child) {
    const subItems = child.children || child.modes || [];
    if (!subItems.length) return;

    if (this._popupHideTimer) { clearTimeout(this._popupHideTimer); this._popupHideTimer = null; }

    this.subPopup.innerHTML = subItems.map(si => {
      const key = si.mode || si.module || si.tab || '';
      const kind = si.mode ? 'mode' : (si.module ? 'module' : 'tab');
      return `<button data-sub-child="${key}" data-sub-kind="${kind}"
        class="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-start transition-colors text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 whitespace-nowrap">
        <span class="text-lg leading-none">${si.emoji}</span>
        <span class="flex-1">${this.tt(si.label)}</span>
      </button>`;
    }).join('');

    const btnRect = triggerBtn.getBoundingClientRect();
    if (document.documentElement.dir === 'rtl') {
      this.subPopup.style.left = '';
      this.subPopup.style.right = (window.innerWidth - btnRect.left + 4) + 'px';
    } else {
      this.subPopup.style.right = '';
      this.subPopup.style.left = (btnRect.right + 4) + 'px';
    }
    this.subPopup.style.top = Math.max(btnRect.top, 80) + 'px';
    this.subPopup.classList.remove('hidden');
  }

  _hideSubPopup() {
    if (this.subPopup && !this.subPopup.classList.contains('hidden')) {
      this.subPopup.classList.add('hidden');
    }
  }

  _hidePopup() {
    this._hideSubPopup();
    if (this.popup && !this.popup.classList.contains('hidden')) {
      this.popup.classList.add('hidden');
    }
  }

  _handlePopupClick(btn) {
    const drill = btn.getAttribute('data-popup-drill');
    if (drill === 'legacy') { this.showLegacy(); this.closeSidebarMobile(); return; }
    if (drill === 'letters') { this._hidePopup(); this.openLetterPractice(); return; }
    const kind = btn.getAttribute('data-popup-kind');
    const key = btn.getAttribute('data-popup-child');
    if (kind === 'link') { this._hidePopup(); AppNav.openLink(key); return; }
    if (kind === 'children') {
      const p = APP_NAV_PRIMARY.find(x => x.id === key);
      if (p) { this.onPrimary(key); }
      return;
    }
    if (kind === 'mode') this.openMemMode(key);
    else if (kind === 'tab') { this.switchTab(key); this.closeSidebarMobile(); }
    else this.openLearnModule(key);
  }

  _handleSubPopupClick(btn) {
    const kind = btn.getAttribute('data-sub-kind');
    const key = btn.getAttribute('data-sub-child');
    if (kind === 'mode') this.openMemMode(key);
    else if (kind === 'tab') { this.switchTab(key); this.closeSidebarMobile(); }
    else this.openLearnModule(key);
  }

  _moduleTab(primary) {
    if (primary.tab) return primary.tab;
    const map = { quran: 'reading', anbiya: 'prophets' };
    return map[primary.id] || (primary.id === 'memorize' ? 'memorize' : primary.id);
  }

  tt(key) { return t(key, this.language); }

  // ---- rendering ---------------------------------------------------------

  render() {
    this._hidePopup();
    // A drilled-in children group (Learn, Nabi & Rasul, …) — tracked by id so any
    // number of groups work, not just a hardcoded one.
    if (this.view === 'children') {
      const g = APP_NAV_PRIMARY.find(p => p.id === this.childGroup);
      if (g) return this.renderChildren(g);
    }
    if (this.view === 'memorize') return this.renderChildren(APP_NAV_PRIMARY.find(p => p.id === 'memorize'));
    this.renderPrimary();
  }

  itemClass(active) {
    // The sidebar always uses the dark legacy theme (#343a40), so items must be
    // light-on-dark in BOTH colour schemes — not the light-mode gray text.
    return 'app-nav-item w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-start transition-colors ' +
      (active
        ? 'bg-white/15 text-white'
        : 'text-gray-200 hover:bg-white/10 hover:text-white');
  }

  renderPrimary() {
    this.view = 'primary';
    if (this.legacyWrap) this.legacyWrap.classList.add('hidden');
    this.root.classList.remove('hidden');
    const toolBtn = (tool, emoji, label) => `
      <button data-navtool="${tool}" title="${label}" aria-label="${label}"
              class="w-full py-2 text-lg rounded-lg text-gray-200 bg-white/10 hover:bg-white/20 hover:text-white transition-colors">
        ${emoji}
      </button>`;
    this.root.innerHTML = `
      <div id="app-nav-tools" class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-3">
        ${toolBtn('memorize', '🎯', this.tt('memorize'))}
        ${toolBtn('seerah', '🌙', this.tt('seerah_title'))}
        ${toolBtn('mutashabihat', '🪞', this.tt('mutashabihat_title'))}
        ${toolBtn('quiz', '❓', this.tt('quiz_center_title'))}
      </div>
      <h3 class="text-xs uppercase tracking-wide font-semibold text-gray-400 dark:text-gray-500 px-3 mb-2">${this.tt('nav_modules')}</h3>
      ${APP_NAV_PRIMARY.map(p => {
        const active = p.tab && p.tab === this.activeTab;
        const hasChild = p.children || p.modes || p.drill;
        return `
          <button data-primary="${p.id}" class="${this.itemClass(active)}">
            <span class="text-lg leading-none">${p.emoji}</span>
            <span class="flex-1">${this.tt(p.label)}</span>
            ${hasChild ? '<span class="text-gray-400">›</span>' : ''}
          </button>`;
      }).join('')}
    `;
    this.root.querySelectorAll('[data-primary]').forEach(btn => {
      btn.addEventListener('click', () => this.onPrimary(btn.getAttribute('data-primary')));
      btn.addEventListener('mouseenter', () => {
        if (this._popupHideTimer) { clearTimeout(this._popupHideTimer); this._popupHideTimer = null; }
        const p = APP_NAV_PRIMARY.find(x => x.id === btn.getAttribute('data-primary'));
        if (p && (p.children || p.modes)) this._showPopup(btn, p);
      });
      btn.addEventListener('mouseleave', () => {
        if (this.popup && !this.popup.classList.contains('hidden') && !this.popup.matches(':hover')) {
          this._popupHideTimer = setTimeout(() => this._hidePopup(), 200);
        }
      });
    });
    const toolsRow = this.root.querySelector('#app-nav-tools');
    if (toolsRow) toolsRow.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-navtool]');
      if (btn) this.runTool(btn.getAttribute('data-navtool'));
    });
  }

  runTool(name) {
    if (name === 'seerah') { this.switchTab('seerah'); this.closeSidebarMobile(); return; }
    if (name === 'memorize') { this.switchTab('memorize'); this.closeSidebarMobile(); return; }
    if (name === 'mutashabihat') { this.switchTab('mutashabihat'); this.closeSidebarMobile(); return; }
    if (name === 'quiz') { this.switchTab('quiz'); this.closeSidebarMobile(); return; }
    // Legacy tools – delegate to sidebar-menu singleton
    if (typeof sidebarMenu !== 'undefined' && sidebarMenu && typeof sidebarMenu.runTool === 'function') {
      sidebarMenu.runTool(name);
    }
  }

  renderChildren(primary, parentPrimary) {
    if (this.legacyWrap) this.legacyWrap.classList.add('hidden');
    this.root.classList.remove('hidden');
    this._childParent = parentPrimary || null;
    this._childCurrent = primary;
    const items = primary.children
      ? primary.children.map(c => {
          const hasSub = c.children || c.modes;
          return { ...c, key: hasSub ? c.id : (c.module || c.tab), kind: hasSub ? 'children' : (c.tab ? 'tab' : 'module') };
        })
      : primary.modes.map(m => AppNav.modeItem(m));
    this.root.innerHTML = `
      <button data-nav-back class="w-full flex items-center gap-2 px-3 py-2 mb-2 rounded-lg text-sm font-semibold text-gray-200 hover:bg-white/10 hover:text-white">
        <span class="text-lg leading-none rtl-flip">←</span><span>${this.tt('back')}</span>
      </button>
      <button data-nav-heading="${primary.id}"
        class="w-full flex items-center gap-2 px-3 py-2 mb-2 rounded-lg text-sm font-bold text-white hover:bg-white/10 transition-colors text-start"
        title="${this.tt('back')}">
        <span>${primary.emoji}</span><span class="flex-1">${this.tt(primary.label)}</span>
        <span class="text-xs text-gray-400">⌂</span>
      </button>
      ${items.map(it => {
        const active = (it.kind === 'mode' && this.activeTab === 'memorize' && this.memMode === it.key)
          || (it.kind === 'tab' && this.activeTab === it.key);
        return `
        <button data-child="${it.key}" data-kind="${it.kind}" data-drill="${it.drill || ''}" class="${this.itemClass(active)}">
          <span class="text-lg leading-none">${it.emoji}</span>
          <span class="flex-1">${this.tt(it.label)}</span>
          ${it.children || it.modes ? '<span class="text-gray-400">›</span>' : ''}
        </button>`;
      }).join('')}
    `;
    this.root.querySelector('[data-nav-back]').addEventListener('click', () => {
      if (this._childParent) { this.renderChildren(this._childParent); }
      else { this.showPrimary(); }
    });
    const heading = this.root.querySelector('[data-nav-heading]');
    if (heading) heading.addEventListener('click', () => {
      this._hidePopup();
      const tab = this._moduleTab(primary);
      this.switchTab(tab);
      this.closeSidebarMobile();
      this.showPrimary();
    });
    this.root.querySelectorAll('[data-child]').forEach(btn => {
      btn.addEventListener('click', () => {
        const drill = btn.getAttribute('data-drill');
        if (drill === 'legacy') { this.showLegacy(); this.closeSidebarMobile(); return; }
        if (drill === 'letters') { this.openLetterPractice(); return; }
        const kind = btn.getAttribute('data-kind');
        if (kind === 'children') {
          const key = btn.getAttribute('data-child');
          const child = primary.children ? primary.children.find(c => c.id === key) : null;
          if (child) {
            this.childGroup = child.id;
            this.renderChildren(child, primary);
          }
          return;
        }
        const key = btn.getAttribute('data-child');
        if (kind === 'link') { AppNav.openLink(key); return; }
        if (kind === 'mode') this.openMemMode(key);
        else if (kind === 'tab') { this.switchTab(key); this.closeSidebarMobile(); }
        else this.openLearnModule(key);
      });
    });
  }

  /** Does this primary (or any of its descendants) own the given tab? */
  _ownsTab(p, tab) {
    if (!p) return false;
    if (p.tab === tab) return true;
    if (p.children && p.id === tab) return true;   // a group's own hub tab (Allah, Themes)
    if (p.modes && tab === 'memorize') return true;
    const walk = (kids) => (kids || []).some(c => c.tab === tab || walk(c.children));
    return walk(p.children);
  }

  highlightActive() {
    this.root.querySelectorAll('[data-primary]').forEach(btn => {
      const p = APP_NAV_PRIMARY.find(x => x.id === btn.getAttribute('data-primary'));
      const active = this._ownsTab(p, this.activeTab);
      btn.className = this.itemClass(active);
    });
  }

  // ---- navigation --------------------------------------------------------

  onPrimary(id) {
    const p = APP_NAV_PRIMARY.find(x => x.id === id);
    if (!p) return;
    if (p.drill === 'legacy') return this.showLegacy();
    if (p.children) { this.view = 'children'; this.childGroup = p.id; return this.renderChildren(p); }
    if (p.modes) { this.view = 'memorize'; return this.renderChildren(p); }
    if (p.learnModule) { this.openLearnModule(p.learnModule); return; }
    if (p.tab) { this.switchTab(p.tab); this.closeSidebarMobile(); }
  }

  showPrimary() {
    this._hidePopup();
    this.view = 'primary';
    this.renderPrimary();
    this.highlightActive();
  }

  showLegacy() {
    this._hidePopup();
    this.root.classList.add('hidden');
    if (this.legacyWrap) this.legacyWrap.classList.remove('hidden');
  }

  openLearnModule(module) {
    this.switchTab('learn');
    // learn.js listens for this and reveals the matching root; the module renders itself.
    window.dispatchEvent(new CustomEvent('learnModuleSelected', { detail: { module } }));
    this.closeSidebarMobile();
  }

  /** Tajweed → Letter practice view (a view inside the tajweedlearn tab, not a tab of its own). */
  openLetterPractice() {
    this.switchTab('tajweedlearn');
    if (typeof tajweedLearn !== 'undefined' && tajweedLearn) tajweedLearn.openLetters();
    this.closeSidebarMobile();
  }

  openMemMode(mode) {
    this.switchTab('memorize');
    this.setMemMode(mode);
    this.closeSidebarMobile();
  }

  setMemMode(mode) {
    this.memMode = mode;
    const panels = {
      speech: document.getElementById('memorize-container'),
      typing: document.getElementById('type-memorize-root'),
      arrange: document.getElementById('word-arrange-root'),
      record: document.getElementById('record-memorize-root')
    };
    Object.entries(panels).forEach(([m, el]) => { if (el) el.classList.toggle('hidden', m !== mode); });
    // Reflect the active mode on the in-panel buttons
    document.querySelectorAll('#memorize-modes [data-mmode]').forEach(btn => {
      const on = btn.getAttribute('data-mmode') === mode;
      btn.classList.toggle('active', on);
      btn.classList.toggle('bg-primary', on);
      btn.classList.toggle('text-white', on);
      btn.classList.toggle('shadow', on);
      btn.classList.toggle('bg-gray-100', !on);
      btn.classList.toggle('dark:bg-gray-700', !on);
      btn.classList.toggle('text-gray-700', !on);
      btn.classList.toggle('dark:text-gray-200', !on);
    });
    // The typing / arrange modules render on this event (idempotent re-render).
    if (mode === 'typing') window.dispatchEvent(new CustomEvent('learnModuleSelected', { detail: { module: 'typememorize' } }));
    if (mode === 'arrange') window.dispatchEvent(new CustomEvent('learnModuleSelected', { detail: { module: 'wordarrange' } }));
    if (mode === 'record') window.dispatchEvent(new CustomEvent('learnModuleSelected', { detail: { module: 'recordmemorize' } }));
  }

  switchTab(tabId) {
    if (typeof tabSystem !== 'undefined' && tabSystem) tabSystem.switchTab(tabId);
  }

  closeSidebarMobile() {
    if (window.innerWidth >= 1024) return;
    document.getElementById('sidebar')?.classList.add('-translate-x-full');
    document.getElementById('sidebar-overlay')?.classList.add('hidden');
  }
}

let appNav;
document.addEventListener('DOMContentLoaded', () => { appNav = new AppNav(); });

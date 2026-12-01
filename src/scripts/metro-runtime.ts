import {
  METRO_ACCENTS,
  type IdentityItem,
  type MetroAccentId,
  type MetroTheme,
} from '../types/metro';

export interface MetroRuntimeBootstrap {
  locale: 'en-US' | 'zh-CN';
  defaultTheme: MetroTheme;
  defaultAccent: MetroAccentId;
  identities: Pick<IdentityItem, 'title' | 'organization'>[];
  toasts: {
    copiedTitle: string;
    accentChangedTitle: string;
    themeChangedTitle: string;
  };
  themeLabels: Record<MetroTheme, string>;
}

const STORAGE_THEME = 'liuxiu-metro-theme';
const STORAGE_ACCENT = 'liuxiu-metro-accent';
const THEME_ORDER: MetroTheme[] = ['dark', 'midnight', 'light'];

export function initMetroRuntime(config: MetroRuntimeBootstrap): void {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let currentTheme: MetroTheme = readStoredTheme(config.defaultTheme);
  let currentAccentId: MetroAccentId = readStoredAccent(config.defaultAccent);
  let activeBlade: string | null = null;
  let liveStep = 0;

  // -------------------------------------------------------------------------
  // 1. Theme & Accent State Synchronization
  // -------------------------------------------------------------------------
  function applyTheme(theme: MetroTheme, notify = false): void {
    currentTheme = theme;
    root.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {
      // Ignore storage failures in private browsing modes
    }

    document.querySelectorAll<HTMLButtonElement>('[data-set-theme]').forEach((btn) => {
      const isActive = btn.dataset.setTheme === theme;
      btn.style.backgroundColor = isActive ? 'var(--metro-accent)' : 'transparent';
      btn.style.color = isActive ? '#ffffff' : 'var(--metro-fg-muted)';
      btn.setAttribute('aria-pressed', String(isActive));
    });

    if (notify) {
      showToast(config.toasts.themeChangedTitle, config.themeLabels[theme]);
    }
  }

  function applyAccent(accentId: MetroAccentId, notify = false): void {
    const accent = METRO_ACCENTS.find((a) => a.id === accentId) ?? METRO_ACCENTS[0];
    currentAccentId = accent.id;
    root.style.setProperty('--metro-accent', accent.hex);
    root.style.setProperty('--metro-accent-dark', accent.darkHex);
    try {
      localStorage.setItem(STORAGE_ACCENT, accent.id);
    } catch {
      // Ignore storage failures
    }

    const hexEl = document.getElementById('tile-accent-hex');
    if (hexEl) {
      hexEl.textContent = accent.hex.toUpperCase();
    }

    document.querySelectorAll<HTMLButtonElement>('[data-set-accent]').forEach((btn) => {
      const isActive = btn.dataset.setAccent === accent.id;
      btn.style.outline = isActive ? '2px solid var(--metro-fg)' : 'none';
      btn.style.outlineOffset = '1px';
      btn.style.opacity = isActive ? '1' : '0.78';
      btn.setAttribute('aria-pressed', String(isActive));
    });

    if (notify) {
      showToast(config.toasts.accentChangedTitle, `${accent.name} (${accent.hex.toUpperCase()})`);
    }
  }

  document.querySelectorAll<HTMLButtonElement>('[data-set-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.setTheme as MetroTheme | undefined;
      if (target && target !== currentTheme) {
        applyTheme(target, true);
      }
    });
  });

  document.querySelectorAll<HTMLElement>('[data-cycle-theme]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = THEME_ORDER.indexOf(currentTheme);
      const next = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
      applyTheme(next, true);
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-set-accent]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.setAccent as MetroAccentId | undefined;
      if (target) {
        applyAccent(target, true);
      }
    });
  });

  document.querySelectorAll<HTMLElement>('[data-cycle-accent]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = METRO_ACCENTS.findIndex((a) => a.id === currentAccentId);
      const next = METRO_ACCENTS[(idx + 1) % METRO_ACCENTS.length];
      applyAccent(next.id, true);
    });
  });

  applyTheme(currentTheme, false);
  applyAccent(currentAccentId, false);

  // -------------------------------------------------------------------------
  // 2. Classic Windows 8 Live Digital Clock (Asia/Shanghai UTC+8)
  // -------------------------------------------------------------------------
  function updateLiveClock(): void {
    const timeEl = document.getElementById('metro-live-time');
    const dateEl = document.getElementById('metro-live-date');
    if (!timeEl && !dateEl) return;

    const now = new Date();
    try {
      if (timeEl) {
        timeEl.textContent = new Intl.DateTimeFormat(config.locale, {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: 'Asia/Shanghai',
        }).format(now);
      }
      if (dateEl) {
        dateEl.textContent = new Intl.DateTimeFormat(config.locale, {
          month: 'short',
          day: 'numeric',
          weekday: 'short',
          timeZone: 'Asia/Shanghai',
        }).format(now);
      }
    } catch {
      if (timeEl) {
        timeEl.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      }
    }
  }

  updateLiveClock();
  window.setInterval(updateLiveClock, 15000);

  // -------------------------------------------------------------------------
  // 3. Metro 3D Tilt-on-Press Physics
  // -------------------------------------------------------------------------
  if (!reducedMotion) {
    document.querySelectorAll<HTMLElement>('[data-metro-tile]').forEach((tile) => {
      tile.addEventListener('pointerdown', (e) => {
        const rect = tile.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateY = (x * 11).toFixed(2);
        const rotateX = (-y * 11).toFixed(2);
        tile.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(0.975)`;
      });

      const reset = () => {
        tile.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
      };

      tile.addEventListener('pointerup', reset);
      tile.addEventListener('pointerleave', reset);
      tile.addEventListener('pointercancel', reset);
    });
  }

  // -------------------------------------------------------------------------
  // 4. Metro Blade Drawers & Career Pivot Filtering
  // -------------------------------------------------------------------------
  function setPivotFilter(category: string): void {
    const cards = document.querySelectorAll<HTMLElement>('[data-identity-card]');
    let visibleCount = 0;

    cards.forEach((card) => {
      const matches = category === 'all' || card.dataset.category === category;
      card.style.display = matches ? 'flex' : 'none';
      if (matches) visibleCount += 1;
    });

    const counter = document.getElementById('career-pivot-counter');
    if (counter) {
      counter.textContent = `PIVOT · ${visibleCount}/${cards.length}`;
    }

    document.querySelectorAll<HTMLButtonElement>('[data-pivot-tab]').forEach((tab) => {
      const isActive = tab.dataset.pivotTab === category;
      tab.setAttribute('aria-pressed', String(isActive));
      tab.style.opacity = isActive ? '1' : '0.48';
      tab.style.color = isActive ? 'var(--metro-accent)' : 'var(--metro-fg)';
      tab.style.borderBottom = isActive ? '2px solid var(--metro-accent)' : '2px solid transparent';
      tab.style.fontWeight = isActive ? '400' : '200';
    });
  }

  function openBlade(name: string, filter?: string): void {
    closeAllBlades();
    const blade = document.querySelector<HTMLElement>(`[data-metro-blade="${name}"]`);
    if (!blade) return;

    if (name === 'career') {
      setPivotFilter(filter || 'all');
    }

    blade.classList.remove('hidden');
    activeBlade = name;
    document.body.style.overflow = 'hidden';

    const closeBtn = blade.querySelector<HTMLElement>('button[data-close-blade]');
    closeBtn?.focus();
  }

  function closeAllBlades(): void {
    document.querySelectorAll<HTMLElement>('[data-metro-blade]').forEach((blade) => {
      blade.classList.add('hidden');
    });
    activeBlade = null;
    document.body.style.overflow = '';
  }

  document.querySelectorAll<HTMLElement>('[data-open-blade]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const name = trigger.dataset.openBlade;
      if (!name) return;
      openBlade(name, trigger.dataset.careerFilter);
    });
  });

  document.querySelectorAll<HTMLElement>('[data-close-blade]').forEach((closer) => {
    closer.addEventListener('click', closeAllBlades);
  });

  document.querySelectorAll<HTMLButtonElement>('[data-pivot-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.pivotTab;
      if (cat) setPivotFilter(cat);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeBlade) {
      closeAllBlades();
    }
  });

  setPivotFilter('all');

  // -------------------------------------------------------------------------
  // 5. One-Click Clipboard Copy & Bottom-Right Metro Toast Engine
  // -------------------------------------------------------------------------
  function showToast(title: string, detail: string): void {
    const container = document.getElementById('metro-toast-container');
    if (!container) return;

    const accent = METRO_ACCENTS.find((a) => a.id === currentAccentId) ?? METRO_ACCENTS[0];
    const toast = document.createElement('div');
    toast.className =
      'metro-toast pointer-events-auto min-w-[260px] max-w-xs px-4 py-3 text-white flex items-start gap-3';
    toast.style.backgroundColor = accent.hex;

    const wrap = document.createElement('div');
    wrap.className = 'flex-1 min-w-0';

    const titleEl = document.createElement('div');
    titleEl.className = 'text-[11px] font-semibold uppercase tracking-wider opacity-85';
    titleEl.textContent = title;

    const detailEl = document.createElement('div');
    detailEl.className = 'text-sm font-normal truncate mt-0.5';
    detailEl.textContent = detail;

    wrap.appendChild(titleEl);
    wrap.appendChild(detailEl);
    toast.appendChild(wrap);
    container.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(30px)';
      toast.style.transition = 'all 220ms ease';
      window.setTimeout(() => toast.remove(), 230);
    }, 2400);
  }

  async function copyToClipboard(text: string): Promise<void> {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch {
        // Fallback below for restricted contexts
      }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const legacyDoc = document as Document & {
      execCommand?: (commandId: string) => boolean;
    };
    legacyDoc.execCommand?.('copy');
    ta.remove();
  }

  document.querySelectorAll<HTMLElement>('[data-copy-value]').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const value = btn.dataset.copyValue;
      const label = btn.dataset.copyLabel ?? '';
      if (!value) return;
      await copyToClipboard(value);
      const preview = value.includes('\n') ? `${label} { ... }` : `${label}: ${value}`;
      showToast(config.toasts.copiedTitle, preview);
    });
  });

  // -------------------------------------------------------------------------
  // 6. Staggered In-Place Live Tile Cycles (Profile / FIAT LUX / xiu.moe / Career)
  // -------------------------------------------------------------------------
  function setLivePair(idPrefix: string, face: number): void {
    const f0 = document.getElementById(`${idPrefix}-0`);
    const f1 = document.getElementById(`${idPrefix}-1`);
    if (!f0 || !f1) return;
    f0.classList.toggle('face-active', face === 0);
    f0.classList.toggle('face-above', face !== 0);
    f1.classList.toggle('face-active', face === 1);
    f1.classList.toggle('face-below', face !== 1);
  }

  if (!reducedMotion && config.identities.length > 0) {
    window.setInterval(() => {
      if (document.hidden || activeBlade) return;
      liveStep += 1;

      setLivePair('live-profile', liveStep % 2);
      setLivePair('live-game', Math.floor((liveStep + 1) / 2) % 2);
      setLivePair('live-xiumoe', Math.floor(liveStep / 2) % 2);
      setLivePair('live-gallery', Math.floor((liveStep + 1) / 3) % 2);

      const identity = config.identities[liveStep % config.identities.length];
      const ticker = document.getElementById('live-career-ticker');
      const titleEl = document.getElementById('live-career-title');
      const orgEl = document.getElementById('live-career-org');
      if (ticker && titleEl && orgEl) {
        ticker.style.opacity = '0';
        window.setTimeout(() => {
          titleEl.textContent = identity.title;
          orgEl.textContent = identity.organization;
          ticker.style.opacity = '1';
        }, 180);
      }
    }, 3800);
  }
}

function readStoredTheme(fallback: MetroTheme): MetroTheme {
  try {
    const stored = localStorage.getItem(STORAGE_THEME);
    if (stored === 'dark' || stored === 'midnight' || stored === 'light') {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }
  return fallback;
}

function readStoredAccent(fallback: MetroAccentId): MetroAccentId {
  try {
    const stored = localStorage.getItem(STORAGE_ACCENT) as MetroAccentId | null;
    if (stored && METRO_ACCENTS.some((a) => a.id === stored)) {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }
  return fallback;
}

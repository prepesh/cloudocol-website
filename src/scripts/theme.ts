/**
 * Theme controller. The inline bootstrap in <head> applies the initial theme;
 * this module wires up the toggle controls, persistence, OS-preference changes
 * and cross-tab sync.
 */
type Pref = 'light' | 'dark' | 'system';
type Resolved = 'light' | 'dark';

const KEY = 'cloudocol-theme';
const root = document.documentElement;
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function readPref(): Pref {
  let value: string | null = null;
  try {
    value = localStorage.getItem(KEY);
  } catch {
    /* storage unavailable */
  }
  return value === 'light' || value === 'dark' ? value : 'system';
}

function resolve(pref: Pref): Resolved {
  if (pref === 'system') return systemDark.matches ? 'dark' : 'light';
  return pref;
}

function syncControls(pref: Pref, resolved: Resolved) {
  document.querySelectorAll<HTMLElement>('[data-theme-value]').forEach((el) => {
    el.setAttribute('aria-checked', String(el.dataset.themeValue === pref));
  });
  document.querySelectorAll<HTMLInputElement>('[data-theme-radio]').forEach((el) => {
    el.checked = el.value === pref;
  });
  const label = pref === 'system' ? `System (${resolved})` : pref === 'dark' ? 'Dark' : 'Light';
  document.querySelectorAll<HTMLElement>('[data-theme-trigger]').forEach((el) => {
    el.setAttribute('aria-label', `Color theme: ${label}. Change theme`);
  });
}

function apply(pref: Pref, animate: boolean) {
  const resolved = resolve(pref);
  const commit = () => {
    root.dataset.theme = resolved;
    root.dataset.themePref = pref;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', resolved === 'dark' ? '#171717' : '#FAF8F6');
    syncControls(pref, resolved);
    window.dispatchEvent(new CustomEvent('themechange', { detail: { pref, resolved } }));
  };

  if (!animate || root.dataset.theme === resolved || reducedMotion.matches) {
    commit();
    return;
  }

  if ('startViewTransition' in document) {
    document.startViewTransition(commit);
  } else {
    root.classList.add('theme-switching');
    commit();
    window.setTimeout(() => root.classList.remove('theme-switching'), 320);
  }
}

function setPref(pref: Pref) {
  try {
    localStorage.setItem(KEY, pref);
  } catch {
    /* storage unavailable: the choice still applies for this page view */
  }
  apply(pref, true);
}

/* ---- Popover menu (desktop) ------------------------------------------ */
document.querySelectorAll<HTMLElement>('[data-theme-menu]').forEach((wrap) => {
  const trigger = wrap.querySelector<HTMLButtonElement>('[data-theme-trigger]')!;
  const menu = wrap.querySelector<HTMLElement>('[role="menu"]')!;
  const items = Array.from(menu.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]'));

  const open = (focusIndex?: number) => {
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    const current = items.findIndex((i) => i.getAttribute('aria-checked') === 'true');
    items[focusIndex ?? Math.max(current, 0)]?.focus();
    document.addEventListener('pointerdown', onOutside);
  };

  const close = (returnFocus = true) => {
    if (menu.hidden) return;
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    document.removeEventListener('pointerdown', onOutside);
    if (returnFocus) trigger.focus();
  };

  const onOutside = (e: PointerEvent) => {
    if (!wrap.contains(e.target as Node)) close(false);
  };

  trigger.addEventListener('click', () => (menu.hidden ? open() : close()));
  trigger.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      open(0);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      open(items.length - 1);
    }
  });

  menu.addEventListener('keydown', (e) => {
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const delta = e.key === 'ArrowDown' ? 1 : -1;
      items[(index + delta + items.length) % items.length].focus();
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      items[e.key === 'Home' ? 0 : items.length - 1].focus();
    } else if (e.key === 'Tab') {
      close(false);
    }
  });

  items.forEach((item) =>
    item.addEventListener('click', () => {
      setPref(item.dataset.themeValue as Pref);
      close();
    }),
  );
});

/* ---- Segmented radios (mobile menu) ---------------------------------- */
document.querySelectorAll<HTMLInputElement>('[data-theme-radio]').forEach((input) => {
  input.addEventListener('change', () => {
    if (input.checked) setPref(input.value as Pref);
  });
});

/* ---- External changes ------------------------------------------------- */
systemDark.addEventListener('change', () => {
  if (readPref() === 'system') apply('system', true);
});

window.addEventListener('storage', (e) => {
  if (e.key === KEY || e.key === null) apply(readPref(), false);
});

apply(readPref(), false);

export {};

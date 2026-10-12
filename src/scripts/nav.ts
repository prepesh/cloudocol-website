/** Sticky header state, scroll-progress bar, mobile menu and section scroll-spy. */
const header = document.querySelector<HTMLElement>('[data-header]');
const root = document.documentElement;

let ticking = false;
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 12);
    const max = root.scrollHeight - window.innerHeight;
    root.style.setProperty('--progress', max > 0 ? String(Math.min(y / max, 1)) : '0');
    ticking = false;
  });
};
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });
onScroll();

/* ---- Mobile menu ------------------------------------------------------ */
const menu = document.querySelector<HTMLDialogElement>('[data-menu]');
const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');

if (menu && openBtn) {
  const close = () => menu.open && menu.close();
  openBtn.addEventListener('click', () => {
    menu.showModal();
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  });
  closeBtn?.addEventListener('click', close);
  menu.addEventListener('close', () => {
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    openBtn.focus();
  });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => e.matches && close());
}

/* ---- Scroll-spy for in-page nav targets (home page) ------------------ */
const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')).filter(
  (a) => a.hash && a.pathname === window.location.pathname,
);
const targets = links.map((a) => document.querySelector<HTMLElement>(a.hash)).filter((el): el is HTMLElement => !!el);

if (targets.length && 'IntersectionObserver' in window) {
  const visible = new Map<string, boolean>();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
      const active = targets.find((t) => visible.get(t.id));
      links.forEach((a) => a.classList.toggle('is-active', !!active && a.hash === `#${active.id}`));
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  targets.forEach((t) => io.observe(t));
}

export {};

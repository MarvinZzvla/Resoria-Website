interface MenuItem {
  name: string;
  price: number;
}

interface TicketLine {
  name: string;
  price: number;
  qty: number;
}

interface ReceiptCopy {
  print: string;
  printAgain: string;
  printing: string;
  printed: string;
  idle: string;
  table: string;
  area: string;
  waiter: string;
  register: string;
  cashier: string;
  servedBy: string;
  date: string;
  time: string;
  order: string;
  product: string;
  price: string;
  qty: string;
  lineTotal: string;
  subtotal: string;
  service: string;
  iva: string;
  total: string;
  thanks: string;
  soon: string;
}

interface ReceiptProfile {
  chargeService: boolean;
  ticketKind: 'table' | 'counter' | 'service';
  qtyMode: 'food' | 'retail' | 'wholesale';
  menu: MenuItem[];
  waiters: string[];
  areas: string[];
  copy: ReceiptCopy;
}

const SERVICE_RATE = 0.1;
const IVA_RATE = 0.15;

function money(value: number): string {
  return `C$ ${value.toFixed(2)}`;
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]!;
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function qtyFor(price: number, mode: ReceiptProfile['qtyMode']): number {
  if (mode === 'wholesale') return randomInt(1, 2);
  if (mode === 'retail') {
    if (price < 5) return randomInt(8, 24);
    if (price < 20) return randomInt(2, 6);
    return randomInt(1, 3);
  }
  return randomInt(1, 3);
}

function readProfile(root: HTMLElement): ReceiptProfile | undefined {
  const node = root.querySelector<HTMLScriptElement>('[data-receipt-config]');
  if (!node?.textContent) return undefined;
  return JSON.parse(node.textContent) as ReceiptProfile;
}

function buildTicket(profile: ReceiptProfile): {
  table: number;
  area: string;
  waiter: string;
  register: number;
  date: string;
  time: string;
  order: number;
  lines: TicketLine[];
  subtotal: number;
  service: number;
  iva: number;
  total: number;
} {
  const now = new Date();
  const count = randomInt(1, 4);
  const used = new Set<string>();
  const lines: TicketLine[] = [];

  while (lines.length < count) {
    const item = pick(profile.menu);
    if (used.has(item.name)) continue;
    used.add(item.name);
    lines.push({ name: item.name, price: item.price, qty: qtyFor(item.price, profile.qtyMode) });
  }

  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const service = profile.chargeService ? Math.round(subtotal * SERVICE_RATE * 100) / 100 : 0;
  const iva = Math.round(subtotal * IVA_RATE * 100) / 100;

  return {
    table: randomInt(1, 8),
    area: pick(profile.areas),
    waiter: pick(profile.waiters),
    register: randomInt(1, 3),
    date: `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`,
    time: `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`,
    order: randomInt(1000, 9999),
    lines,
    subtotal,
    service,
    iva,
    total: subtotal + service + iva,
  };
}

function renderMeta(ticket: ReturnType<typeof buildTicket>, profile: ReceiptProfile): string {
  const copy = profile.copy;
  if (profile.ticketKind === 'table') {
    return `
    <p class="receipt-meta">${escapeHtml(copy.table)}: ${ticket.table}</p>
    <p class="receipt-meta">${escapeHtml(copy.area)}: ${escapeHtml(ticket.area)}</p>
    <p class="receipt-meta">${escapeHtml(copy.waiter)}: ${escapeHtml(ticket.waiter)}</p>`;
  }
  if (profile.ticketKind === 'service') {
    return `
    <p class="receipt-meta">${escapeHtml(copy.register)}: ${ticket.register}</p>
    <p class="receipt-meta">${escapeHtml(copy.servedBy)}: ${escapeHtml(ticket.waiter)}</p>`;
  }
  return `
    <p class="receipt-meta">${escapeHtml(copy.register)}: ${ticket.register}</p>
    <p class="receipt-meta">${escapeHtml(copy.cashier)}: ${escapeHtml(ticket.waiter)}</p>`;
}

function renderTicket(ticket: ReturnType<typeof buildTicket>, profile: ReceiptProfile): string {
  const copy = profile.copy;
  const rows = ticket.lines
    .map(
      (line) => `
        <div class="receipt-row">
          <span class="receipt-item">${escapeHtml(line.name)}</span>
          <span>${money(line.price)}</span>
          <span>${line.qty}</span>
          <span>${money(line.price * line.qty)}</span>
        </div>`,
    )
    .join('');

  const serviceLine = profile.chargeService
    ? `<p class="receipt-sum">${escapeHtml(copy.service)}: ${money(ticket.service)}</p>`
    : '';

  return `
    <hr class="receipt-dash" />
    ${renderMeta(ticket, profile)}
    <hr class="receipt-dash" />
    <p class="receipt-meta">${escapeHtml(copy.date)}: ${ticket.date}</p>
    <p class="receipt-meta">${escapeHtml(copy.time)}: ${ticket.time}</p>
    <hr class="receipt-dash" />
    <p class="receipt-order">${escapeHtml(copy.order)} #${ticket.order}</p>
    <div class="receipt-row receipt-head">
      <span>${escapeHtml(copy.product)}</span>
      <span>${escapeHtml(copy.price)}</span>
      <span>${escapeHtml(copy.qty)}</span>
      <span>${escapeHtml(copy.lineTotal)}</span>
    </div>
    <hr class="receipt-dash" />
    ${rows}
    <hr class="receipt-dash receipt-dash-strong" />
    <p class="receipt-sum">${escapeHtml(copy.subtotal)}: ${money(ticket.subtotal)}</p>
    ${serviceLine}
    <p class="receipt-sum">${escapeHtml(copy.iva)}: ${money(ticket.iva)}</p>
    <p class="receipt-total">${escapeHtml(copy.total)}: ${money(ticket.total)}</p>
    <p class="receipt-thanks">${escapeHtml(copy.thanks)}</p>
    <p class="receipt-thanks">${escapeHtml(copy.soon)}</p>
  `;
}

export function initReceiptPrinter(): void {
  const root = document.querySelector<HTMLElement>('[data-receipt-printer]');
  if (!root) return;

  const profile = readProfile(root);
  const button = root.querySelector<HTMLButtonElement>('[data-print-receipt]');
  const feed = root.querySelector<HTMLElement>('[data-receipt-feed]');
  const paper = root.querySelector<HTMLElement>('[data-receipt-paper]');
  const body = root.querySelector<HTMLElement>('[data-receipt-body]');
  const status = root.querySelector<HTMLElement>('[data-receipt-status]');
  if (!profile || !button || !feed || !paper || !body || !status) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const logo = paper.querySelector('img');
  const printer = root.querySelector<HTMLElement>('.printer');
  let printing = false;

  const setStatus = (text: string) => {
    status.textContent = text;
  };

  const waitForLogo = () =>
    new Promise<void>((resolve) => {
      if (!logo || logo.complete) {
        resolve();
        return;
      }
      logo.addEventListener('load', () => resolve(), { once: true });
      logo.addEventListener('error', () => resolve(), { once: true });
    });

  const headerOffset = () => {
    const padding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    return Number.isFinite(padding) ? padding : 120;
  };

  const printerTargetTop = () => {
    if (!printer) return window.scrollY;
    return Math.max(0, printer.getBoundingClientRect().top + window.scrollY - headerOffset() - 12);
  };

  const waitForScroll = (targetTop: number) =>
    new Promise<void>((resolve) => {
      if (Math.abs(window.scrollY - targetTop) < 4) {
        resolve();
        return;
      }

      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        window.removeEventListener('scrollend', finish);
        resolve();
      };

      window.addEventListener('scrollend', finish, { once: true });
      window.setTimeout(finish, reduceMotion ? 50 : 900);
    });

  const scrollToPrinter = async () => {
    if (!printer) return;
    const targetTop = printerTargetTop();
    if (Math.abs(window.scrollY - targetTop) < 4) return;
    window.scrollTo({
      top: targetTop,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
    await waitForScroll(targetTop);
  };

  const printReceipt = async () => {
    if (printing) return;
    printing = true;
    button.disabled = true;
    root.classList.add('is-printing');
    root.classList.remove('is-printed');
    setStatus(profile.copy.printing);

    await scrollToPrinter();

    body.innerHTML = renderTicket(buildTicket(profile), profile);
    await waitForLogo();

    feed.style.transition = 'none';
    paper.style.transition = 'none';
    feed.style.height = '0px';
    paper.style.transform = 'translateY(-18px)';

    const finish = () => {
      feed.style.height = `${paper.scrollHeight}px`;
      paper.style.transform = 'translateY(0)';
      root.classList.remove('is-printing');
      root.classList.add('is-printed');
      button.disabled = false;
      button.textContent = profile.copy.printAgain;
      setStatus(profile.copy.printed);
      printing = false;
    };

    if (reduceMotion) {
      finish();
      return;
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const duration = Math.min(2800, Math.max(1800, paper.scrollHeight * 4.2));
        feed.style.transition = `height ${duration}ms linear`;
        paper.style.transition = `transform ${duration}ms linear`;
        feed.style.height = `${paper.scrollHeight}px`;
        paper.style.transform = 'translateY(0)';
        window.setTimeout(finish, duration + 80);
      });
    });
  };

  button.addEventListener('click', () => {
    void printReceipt();
  });
}

initReceiptPrinter();

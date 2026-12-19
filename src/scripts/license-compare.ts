type PlanView = 'lifetime' | 'saas' | 'none';

function setPlan(root: HTMLElement, plan: PlanView): void {
  root.dataset.selected = plan;
  root.querySelectorAll<HTMLButtonElement>('[data-plan-tab]').forEach((button) => {
    const active = button.dataset.planTab === plan;
    button.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  root.querySelectorAll<HTMLElement>('[data-plan-card]').forEach((card) => {
    card.classList.toggle('is-selected', card.dataset.planCard === plan);
  });
}

function choosePlan(plan: 'lifetime' | 'saas'): void {
  const select = document.getElementById('contact-plan') as HTMLSelectElement | null;
  if (select) select.value = plan;
  document.getElementById('contacto')?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });
}

function initLicenseCompare(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-license-compare]').forEach((compare) => {
    if (compare.dataset.ready === 'true') return;
    compare.dataset.ready = 'true';
    setPlan(compare, 'none');

    compare.querySelectorAll<HTMLButtonElement>('[data-plan-tab]').forEach((button) => {
      button.addEventListener('click', () => {
        const plan = button.dataset.planTab as PlanView | undefined;
        if (plan !== 'lifetime' && plan !== 'saas') return;
        setPlan(compare, compare.dataset.selected === plan ? 'none' : plan);
      });
    });

    compare.querySelectorAll<HTMLElement>('[data-plan-card]').forEach((card) => {
      card.addEventListener('click', (event) => {
        if ((event.target as HTMLElement).closest('[data-choose-plan]')) return;
        const plan = card.dataset.planCard;
        if (plan !== 'lifetime' && plan !== 'saas') return;
        setPlan(compare, compare.dataset.selected === plan ? 'none' : plan);
      });
    });

    compare.querySelectorAll<HTMLButtonElement>('[data-choose-plan]').forEach((button) => {
      button.addEventListener('click', () => {
        const plan = button.dataset.choosePlan;
        if (plan === 'lifetime' || plan === 'saas') choosePlan(plan);
      });
    });
  });
}

initLicenseCompare();
document.addEventListener('astro:page-load', () => initLicenseCompare());

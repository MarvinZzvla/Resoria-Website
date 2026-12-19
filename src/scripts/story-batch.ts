function initStoryBatches(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-story-batch]').forEach((batch) => {
    if (batch.dataset.ready === 'true') return;
    batch.dataset.ready = 'true';

    const pageSize = Number(batch.dataset.pageSize ?? '6');
    const items = [...batch.querySelectorAll<HTMLElement>('[data-story-item]')];
    const button = batch.querySelector<HTMLButtonElement>('[data-stories-more]');
    let shown = Math.min(pageSize, items.length);
    let initialized = false;

    const apply = () => {
      items.forEach((item, index) => {
        const visible = index < shown;
        const wasHidden = item.hidden;
        item.hidden = !visible;
        if (initialized && visible && wasHidden) item.classList.add('is-visible');
      });
      if (button) button.hidden = shown >= items.length;
      initialized = true;
    };

    apply();
    button?.addEventListener('click', () => {
      shown = Math.min(items.length, shown + pageSize);
      apply();
    });
  });
}

initStoryBatches();
document.addEventListener('astro:page-load', () => initStoryBatches());

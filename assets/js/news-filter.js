(() => {
  const filters = document.querySelector('.lab-news .news-filters');
  const entries = document.querySelectorAll('#news-list .news-entry');
  const status = document.getElementById('news-status');
  if (!filters || !entries.length || !status) return;

  const buttons = filters.querySelectorAll('button[data-filter]');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      for (const option of buttons) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      let count = 0;
      for (const entry of entries) {
        entry.hidden = category !== 'all' && entry.dataset.category !== category;
        if (!entry.hidden) count++;
      }
      status.textContent = count + (count === 1 ? ' announcement shown.' : ' announcements shown.');
    });
  }
  filters.hidden = false;
})();

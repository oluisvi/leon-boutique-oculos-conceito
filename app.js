(() => {
  const cards = [...document.querySelectorAll('.product-card')];
  const chips = [...document.querySelectorAll('.filter-chip')];
  const search = document.querySelector('#search');
  const count = document.querySelector('#results-count');
  const empty = document.querySelector('#empty-state');
  const dialog = document.querySelector('#reference-dialog');
  let activeFilter = 'all';

  function updateResults() {
    const query = search.value.trim().toLocaleLowerCase('pt-BR');
    let visible = 0;
    for (const card of cards) {
      const matchesCategory = activeFilter === 'all' || card.dataset.category.split(' ').includes(activeFilter);
      const matchesQuery = !query || `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase('pt-BR').includes(query);
      const show = matchesCategory && matchesQuery;
      card.hidden = !show;
      if (show) visible++;
    }
    count.textContent = `${visible} ${visible === 1 ? 'referência visual' : 'referências visuais'}`;
    empty.hidden = visible > 0;
    document.querySelector('#product-grid').hidden = visible === 0;
  }

  chips.forEach(chip => chip.addEventListener('click', () => {
    activeFilter = chip.dataset.filter;
    chips.forEach(item => {
      const selected = item === chip;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    updateResults();
  }));
  search.addEventListener('input', updateResults);
  document.querySelector('#clear-search').addEventListener('click', () => {
    search.value = '';
    activeFilter = 'all';
    chips.forEach(item => {
      const selected = item.dataset.filter === 'all';
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    updateResults();
    search.focus();
  });

  document.querySelectorAll('.product-open').forEach(button => button.addEventListener('click', () => {
    const card = button.closest('.product-card');
    const image = button.querySelector('img');
    const title = button.querySelector('strong').textContent;
    const category = card.querySelector('.product-meta>span').textContent.split(' · ')[0];
    const ref = button.dataset.id;
    document.querySelector('#dialog-image').src = image.src;
    document.querySelector('#dialog-image').alt = image.alt;
    document.querySelector('#dialog-ref').textContent = `REF. ${ref} · ${category}`;
    document.querySelector('#dialog-title').textContent = title;
    document.querySelector('#dialog-description').textContent = `Você encontrou a referência ${ref}. Pergunte à equipe quais opções semelhantes estão disponíveis para conhecer.`;
    const inquiry = `Olá! Vi a referência visual ${ref} (${category}) na vitrine da LEON e gostaria de saber quais opções semelhantes estão disponíveis para conhecer.`;
    document.querySelector('#dialog-whatsapp').href = `https://api.whatsapp.com/message/IO3P64F74PM2D1?autoload=1&app_absent=0&text=${encodeURIComponent(inquiry)}`;
    dialog.showModal();
  }));
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
})();

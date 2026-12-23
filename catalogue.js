(() => {
  const P = window.PRODUCTS;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const search = $('pSearch'), cat = $('pCat'), sub = $('pSub'), grid = $('productGrid');
  const unique = list => [...new Set(list)];
  const fill = (select, label, values) => { select.innerHTML = `<option value="">${label}</option>` + values.map(v => `<option>${esc(v)}</option>`).join(''); };
  const subsOf = c => unique(P.filter(p => !c || p.category === c).map(p => p.subcategory));

  const render = () => {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    const found = P.map((p, i) => [p, i]).filter(([p]) => {
      const text = JSON.stringify(Object.values(p)).toLowerCase();
      return (!cat.value || p.category === cat.value) && (!sub.value || p.subcategory === sub.value) && words.every(w => text.includes(w));
    });
    grid.innerHTML = found.map(([p, i]) => `<article class="product-card" data-index="${i}"><div class="product-image"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"></div><div class="product-info"><div class="product-type">${esc(p.category)} / ${esc(p.subcategory)}</div><h3>${esc(p.name)}</h3><p>${esc(p.short)}</p><div class="card-actions"><button type="button" class="product-details-btn" data-open-product>View Details</button><a href="#contact" class="product-link" data-product="${esc(p.name)}">Enquire Now</a></div></div></article>`).join('');
    grid.querySelectorAll('img').forEach(img => img.addEventListener('error', () => { img.parentElement.classList.add('no-photo'); img.remove(); }));
    $('pCount').textContent = found.length ? `Showing ${found.length} of ${P.length} products` : 'No products match. Reset the filters to see all products.';
  };
  const apply = (c, s) => { search.value = ''; cat.value = c; fill(sub, 'All subcategories', subsOf(c)); sub.value = s; render(); };

  fill(cat, 'All categories', unique(P.map(p => p.category)));
  apply('', '');
  search.addEventListener('input', render);
  cat.addEventListener('change', () => { fill(sub, 'All subcategories', subsOf(cat.value)); render(); });
  sub.addEventListener('change', render);
  $('pReset').addEventListener('click', () => apply('', ''));

  // Navigation dropdown, built from the same data.
  const drop = $('navDrop'), dropBtn = $('navDropBtn'), wrap = drop.parentElement;
  const item = (c, s, label, cls) => `<button type="button" class="${cls}" data-cat="${esc(c)}" data-sub="${esc(s)}">${esc(label)}</button>`;
  drop.innerHTML = item('', '', 'All products', 'drop-cat') + unique(P.map(p => p.category)).map(c => item(c, '', c, 'drop-cat') + subsOf(c).map(s => item(c, s, s, 'drop-sub')).join('')).join('');
  const toggle = open => { wrap.classList.toggle('open', open); dropBtn.setAttribute('aria-expanded', String(open)); };
  dropBtn.addEventListener('click', () => toggle(!wrap.classList.contains('open')));
  drop.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    apply(b.dataset.cat, b.dataset.sub);
    toggle(false);
    $('mainNav').classList.remove('open');
    $('menuToggle').setAttribute('aria-expanded', 'false');
    $('products').scrollIntoView({ behavior: 'smooth' });
  });
  document.addEventListener('click', e => { if (!wrap.contains(e.target)) toggle(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });

  const formSelect = document.querySelector('select[name="product"]');
  formSelect.length = 1;
  [...P.map(p => p.name), 'Other / Multiple Products'].forEach(n => formSelect.add(new Option(n)));
})();

(() => {
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const backTop = document.getElementById('backTop');
  const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const sections = [...document.querySelectorAll('main section[id]')];

  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  navLinks.forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 20);
    backTop.classList.toggle('visible', y > 500);
    let active = 'home';
    sections.forEach(section => { if (y >= section.offsetTop - 160) active = section.id; });
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${active}`));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.getElementById('year').textContent = new Date().getFullYear();


  // Product detail modal and enquiry hand-off.
  const productModal = document.getElementById('productModal');
  const productModalImage = document.getElementById('productModalImage');
  const productModalType = document.getElementById('productModalType');
  const productModalTitle = document.getElementById('productModalTitle');
  const productModalDescription = document.getElementById('productModalDescription');
  const productModalEnquire = document.getElementById('productModalEnquire');
  let selectedProduct = '';

  const selectProductInForm = productName => {
    const select = document.querySelector('select[name="product"]');
    const name = productName.toLowerCase();
    let option = [...select.options].find(o => o.text.toLowerCase() === name || o.value.toLowerCase() === name);
    if (!option && name.includes('welded')) option = [...select.options].find(o => o.text.includes('Welded'));
    if (!option && (name.includes('coil') || name.includes('plate') || name.includes('sheet'))) option = [...select.options].find(o => o.text.includes('Other / Multiple'));
    if (!option && name.includes('bar')) option = [...select.options].find(o => o.text.includes('Bars'));
    if (!option && (name.includes('pipe') || name.includes('tube'))) option = [...select.options].find(o => o.text.includes('GI, ERW'));
    select.value = option ? option.value : 'Other / Multiple Products';
  };

  const productModalSpecs = document.getElementById('productModalSpecs');
  const openProductModal = p => {
    selectedProduct = p.name;
    productModalImage.style.visibility = 'visible';
    productModalImage.onerror = () => { productModalImage.style.visibility = 'hidden'; };
    productModalImage.src = p.image;
    productModalImage.alt = p.name;
    productModalType.textContent = `${p.category} / ${p.subcategory}`;
    productModalTitle.textContent = p.name;
    productModalDescription.textContent = p.description;
    productModalSpecs.innerHTML = '';
    const ask = 'On enquiry';
    [['Product Name', p.name], ['Size / Dimensions', p.size || ask], ['Thickness', p.thickness || ask], ['Grades / Standards', p.grades || ask], ['Surface Finish', p.finish || ask],
      ...p.other].forEach(([k, v]) => {
      const tr = document.createElement('tr'), th = document.createElement('th'), td = document.createElement('td');
      th.textContent = k; td.textContent = v; tr.append(th, td); productModalSpecs.appendChild(tr);
    });
    productModal.classList.add('open');
    productModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    productModal.querySelector('.product-modal-close').focus();
  };
  const closeProductModal = () => {
    productModal.classList.remove('open');
    productModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.getElementById('productGrid').addEventListener('click', e => {
    const card = e.target.closest('.product-card');
    if (!card) return;
    const p = window.PRODUCTS[card.dataset.index];
    if (e.target.closest('[data-product]')) selectProductInForm(p.name);
    else if (e.target.closest('[data-open-product], .product-image, h3')) openProductModal(p);
  });
  productModal.querySelectorAll('[data-close-product]').forEach(button => button.addEventListener('click', closeProductModal));
  productModalEnquire.addEventListener('click', () => {
    selectProductInForm(selectedProduct);
    closeProductModal();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => document.querySelector('#enquiryForm input[name="name"]').focus(), 650);
  });

  // Gallery lightbox.
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const closeLightbox = () => { lightbox.classList.remove('open'); lightboxImage.src = ''; document.body.style.overflow = ''; };
  document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.querySelector('img').alt;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }));
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeLightbox(); closeProductModal(); } });

  // The enquiry form posts directly to FormSubmit (external service; verify the recipient email before launch).
  // Native required-field validation runs before the browser submits the form.

})();

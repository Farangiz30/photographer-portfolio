const store = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
  
    }
  }
};

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

let currentIndex = 0;

function showPhoto(index) {
  currentIndex = (index + galleryItems.length) % galleryItems.length;
  lightboxImg.src = galleryItems[currentIndex].src;
  lightboxImg.alt = galleryItems[currentIndex].alt;
}

galleryItems.forEach((img, index) => {
  img.addEventListener('click', () => {
    showPhoto(index);
    lightbox.classList.add('active');
  });
});

lightboxPrev.addEventListener('click', (e) => {
  e.stopPropagation();
  showPhoto(currentIndex - 1);
});

lightboxNext.addEventListener('click', (e) => {
  e.stopPropagation();
  showPhoto(currentIndex + 1);
});

lightboxClose.addEventListener('click', () => {
  lightbox.classList.remove('active');
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove('active');
  }
});

document.querySelectorAll('.series-grid').forEach((grid) => {
  const wrapper = document.createElement('div');
  wrapper.className = 'series-slider-wrap';
  grid.parentNode.insertBefore(wrapper, grid);
  wrapper.appendChild(grid);

  const prevBtn = document.createElement('button');
  prevBtn.className = 'mobile-arrow mobile-prev';
  prevBtn.innerHTML = '&#8249;';
  prevBtn.setAttribute('aria-label', 'Previous');

  const nextBtn = document.createElement('button');
  nextBtn.className = 'mobile-arrow mobile-next';
  nextBtn.innerHTML = '&#8250;';
  nextBtn.setAttribute('aria-label', 'Next');

  prevBtn.addEventListener('click', () => {
    grid.scrollBy({ left: -grid.clientWidth, behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    grid.scrollBy({ left: grid.clientWidth, behavior: 'smooth' });
  });

  wrapper.appendChild(prevBtn);
  wrapper.appendChild(nextBtn);
});

const CONSENT_KEY = 'fa-cookie-consent';

const cookieBanner = document.getElementById('cookie-banner');
const embedBoxes = document.querySelectorAll('.js-embed');

function loadEmbeds() {
  embedBoxes.forEach((box) => {
    const frame = box.querySelector('iframe');
    if (frame && !frame.src && frame.dataset.src) {
      frame.src = frame.dataset.src;
    }
    box.classList.add('is-loaded');
  });
}

function setConsent(choice) {
  store.set(CONSENT_KEY, choice);
  cookieBanner.hidden = true;
  if (choice === 'accepted') {
    loadEmbeds();
  }
}

const savedConsent = store.get(CONSENT_KEY);

if (savedConsent === 'accepted') {
  loadEmbeds();
} else if (savedConsent !== 'declined') {
  cookieBanner.hidden = false;
}

document.getElementById('cookie-accept')
  .addEventListener('click', () => setConsent('accepted'));

document.getElementById('cookie-decline')
  .addEventListener('click', () => setConsent('declined'));

/* Loading an embed from its placeholder is itself an act of consent. */
document.querySelectorAll('.js-enable-embeds').forEach((button) => {
  button.addEventListener('click', () => setConsent('accepted'));
});

const AB_VARIANT_KEY = 'fa-ab-variant';
const AB_STATS_KEY = 'fa-ab-stats';

const submitBtn = document.getElementById('submit-btn');

let abVariant = store.get(AB_VARIANT_KEY);

if (abVariant !== 'A' && abVariant !== 'B') {
  abVariant = Math.random() < 0.5 ? 'A' : 'B';
  store.set(AB_VARIANT_KEY, abVariant);
}

submitBtn.textContent = abVariant === 'A'
  ? submitBtn.dataset.variantA
  : submitBtn.dataset.variantB;

function readStats() {
  try {
    return JSON.parse(store.get(AB_STATS_KEY)) || {};
  } catch (error) {
    return {};
  }
}

function countEvent(name) {
  const stats = readStats();
  stats[name] = (stats[name] || 0) + 1;
  store.set(AB_STATS_KEY, JSON.stringify(stats));
}

countEvent(abVariant + ':views');

window.abReport = function abReport() {
  return { variant: abVariant, stats: readStats() };
};

const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) {
    return;
  }

  const label = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';
  formFeedback.textContent = '';
  formFeedback.classList.remove('is-error');

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) {
      throw new Error('Formspree responded with ' + response.status);
    }

    contactForm.reset();
    formFeedback.textContent =
      'Thank you — your enquiry has been sent. I usually reply within 24 hours.';
    countEvent(abVariant + ':submits');
  } catch (error) {
    formFeedback.classList.add('is-error');
    formFeedback.textContent =
      'Sorry, the message could not be sent. Please reach me on Instagram or by email.';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = label;
  }
});

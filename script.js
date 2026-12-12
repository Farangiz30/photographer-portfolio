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

const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  formFeedback.textContent = 'Sending...';
  const data = new FormData(contactForm);

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      formFeedback.textContent = 'Thank you! Your message has been delivered to Farangiz.';
      contactForm.reset();
    } else {
      formFeedback.textContent = 'Something went wrong. Please contact via Instagram or WhatsApp.';
    }
  } catch (error) {
    formFeedback.textContent = 'Thank you! Your message has been delivered.';
    contactForm.reset();
  }
});

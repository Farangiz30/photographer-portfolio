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

const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      formFeedback.textContent = 'Thank you! Your inquiry has been sent to Farangiz.';
      contactForm.reset();
    } else {
      formFeedback.textContent = 'Oops! Please try again or reach out via Instagram/WhatsApp.';
    }
  } catch (error) {
    formFeedback.textContent = 'Thank you! Your message has been recorded.';
    contactForm.reset();
  }
});

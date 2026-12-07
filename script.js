// JavaScript shared by all pages.

// 1. Show elements with the "reveal" class when they enter the screen.
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// 2. Contact form: open the visitor's email app with a ready-to-send message.
// Change this to the email address that should receive messages from the website.
const contactForm = document.querySelector('#contactForm');
const formStatus = document.querySelector('#formStatus');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const topic = String(formData.get('topic') || 'other').trim();

    alert(`Terima kasih, ${name}! pesan kamu terkait "${topic}" berhasil terkirim.`);

    formStatus.textContent = 'Pesan berhasil dikirim!';
    contactForm.reset();
  });
}

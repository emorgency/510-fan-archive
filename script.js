
// ========================================
// 1. REVEAL ANIMATION
// ========================================

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }

            });

        },
        { threshold: 0.12 }
    );

    revealItems.forEach((item) => {
        revealObserver.observe(item);
    });

} else {

    revealItems.forEach((item) => {
        item.classList.add('is-visible');
    });

}


// ========================================
// 2. CONTACT FORM
// ========================================

const contactForm = document.querySelector('#contactForm');

const formSuccess = document.querySelector('#formSuccess');

const sendAnother = document.querySelector('#sendAnother');


// Cek apakah elemen form tersedia.
if (contactForm && formSuccess && sendAnother) {

    // Ketika tombol SEND MESSAGE ditekan.
    contactForm.addEventListener('submit', (event) => {

        event.preventDefault();

        // Periksa apakah semua input valid.
        if (!contactForm.reportValidity()) {
            return;
        }

        // Sembunyikan form.
        contactForm.hidden = true;

        // Tampilkan pesan berhasil.
        formSuccess.hidden = false;

    });


    // Ketika tombol KIRIM PESAN LAIN ditekan.
    sendAnother.addEventListener('click', () => {

        // Kosongkan semua input.
        contactForm.reset();

        // Sembunyikan pesan berhasil.
        formSuccess.hidden = true;

        // Tampilkan form kembali.
        contactForm.hidden = false;

        // Arahkan fokus ke input nama.
        document.querySelector('#name').focus();

    });

}

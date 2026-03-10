document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const statusMessage = document.getElementById('status-message');

    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Clear previous state
        let isValid = true;
        const inputs = ['name', 'email', 'phone', 'message'];
        const currentLang = localStorage.getItem('selectedLang') || 'ar';

        inputs.forEach(id => {
            const input = document.getElementById(id);
            const errorSpan = document.getElementById(`${id}-error`);
            input.classList.remove('error-border');
            errorSpan.style.display = 'none';
            errorSpan.textContent = '';
        });

        statusMessage.style.display = 'none';
        statusMessage.className = 'card glass';

        // Validate fields
        inputs.forEach(id => {
            const input = document.getElementById(id);
            const errorSpan = document.getElementById(`${id}-error`);

            if (!input.value.trim()) {
                isValid = false;
                input.classList.add('error-border');
                errorSpan.textContent = window.translations[currentLang].contact_error_required;
                errorSpan.style.display = 'block';
            } else if (id === 'phone') {
                // Phone validation (only digits)
                const phoneVal = input.value.trim();
                const isNumeric = /^\d+$/.test(phoneVal);
                if (!isNumeric) {
                    isValid = false;
                    input.classList.add('error-border');
                    errorSpan.textContent = window.translations[currentLang].contact_error_phone;
                    errorSpan.style.display = 'block';
                }
            }
        });

        if (isValid) {
            // Success
            statusMessage.textContent = window.translations[currentLang].contact_success;
            statusMessage.classList.add('success');
            statusMessage.style.display = 'block';
            contactForm.reset();

            // Scroll to message
            statusMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            // Optional: generic error message if needed
            // statusMessage.textContent = "يرجى تصحيح الأخطاء أعلاه.";
            // statusMessage.classList.add('error');
            // statusMessage.style.display = 'block';
        }
    });
});

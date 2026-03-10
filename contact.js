document.addEventListener('DOMContentLoaded', function () {
    const contactForm = document.getElementById('contactForm');
    const phoneInput = document.getElementById('phone');
    const phoneError = document.getElementById('phoneError');
    const successMessage = document.getElementById('successMessage');
    const formContainer = document.getElementById('formContainer');

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault(); // منع الإرسال التلقائي

            // إعادة ضبط الرسائل
            phoneError.style.display = 'none';
            let isValid = true;

            // التحقق من رقم الهاتف (أرقام فقط)
            const phoneValue = phoneInput.value.trim();
            const phoneRegex = /^[0-9\s\-+]+$/;

            if (!phoneRegex.test(phoneValue) || phoneValue.length < 7) {
                phoneError.style.display = 'block';
                isValid = false;
            }

            // التحقق من الحقول المطلوبة (بمعايير HTML5 سلفاً ولكن نتأكد هنا أيضاً)
            const inputs = contactForm.querySelectorAll('input[required], textarea[required]');
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    // تلميح: المتصفح سيظهر رسالة "الرجاء ملء هذا الحقل" تلقائياً بسبب required
                }
            });

            if (isValid) {
                // إخفاء النموذج وإظهار رسالة النجاح
                formContainer.style.display = 'none';
                successMessage.style.display = 'block';

                // تمرير الشاشة لأعلى رسالة النجاح
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }
});

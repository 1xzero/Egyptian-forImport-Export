// Intersection Observer for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

    // Form Submission Mock
    const quoteForm = document.getElementById('quoteForm');
    const successMsg = document.getElementById('formSuccess');

    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulate processing
            const btn = quoteForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'PROCESSING...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerText = originalText;
                btn.disabled = false;
                quoteForm.reset();
                successMsg.classList.remove('hidden');
                
                // Hide message after 4 seconds
                setTimeout(() => {
                    successMsg.classList.add('hidden');
                }, 4000);
            }, 1000);
        });
    }
});
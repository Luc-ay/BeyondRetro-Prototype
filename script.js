document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize AOS Animation Library
    AOS.init({
        once: true,
        offset: 50,
        duration: 800
    });

    // Mock Quick Add interaction
    const quickAddBtns = document.querySelectorAll('.btn-quick-add');
    
    quickAddBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const originalText = e.target.innerText;
            e.target.innerText = 'ADDED TO BAG ✓';
            e.target.style.backgroundColor = '#D32F2F';
            e.target.style.color = '#fff';
            
            setTimeout(() => {
                e.target.innerText = originalText;
                e.target.style.backgroundColor = '#111111';
            }, 2000);
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

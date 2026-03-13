// تأثير الـ Navbar عند السكرول
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.padding = '10px 0';
        nav.style.background = '#fcfcfc';
    } else {
        nav.style.padding = '15px 0';
        nav.style.background = '#2c3e50'; // اللون الأصلي
    }
});

// معالجة نموذج الحجز
const contactForm = document.getElementById('proForm');
if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const user = document.getElementById('uName').value;
        const dog = document.getElementById('dName').value;
        const pack = document.getElementById('pType').value === 'gold' ? 'الذهبية' : 'الفضية';
        
        alert(`شكرًا لك ${user}! تم حجز باقة ${pack} لـ ${dog}.`);
        this.reset();
    });
}

// دالة تبديل التباين
function toggleContrast() {
    document.body.classList.toggle('high-contrast');
}

// اختيار الكروت
function selectCard(element) {
    const cards = document.querySelectorAll('.card');
    cards.forEach(c => c.classList.remove('selected'));
    element.classList.add('selected');
}
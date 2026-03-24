// 1. Interaksi Tombol "Work With Us"
const btnWork = document.querySelector('.btn-work');

btnWork.addEventListener('click', () => {
    alert('Terima kasih! Kami akan segera menghubungi Anda.');
});

// 2. Interaksi Tombol "View Schedule" (ID: btnView)
const btnView = document.getElementById('btnView');
if (btnView) {
    btnView.addEventListener('click', () => {
        alert('Jadwal akan segera dibuka!');
    });
}

// 3. Animasi Muncul Saat Di-scroll (Fade In & Slide Up)
const cards = document.querySelectorAll('.card, .support-card');

const scrollAnimation = () => {
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight - 100;

        if(cardTop < triggerPoint) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
};

// Jalankan saat scroll
window.addEventListener('scroll', scrollAnimation);

// Jalankan sekali saat halaman pertama kali dimuat (antisipasi jika sudah di posisi tengah)
window.addEventListener('load', scrollAnimation);
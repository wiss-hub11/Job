// Menu Mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Tutup menu otomatis saat link diklik
navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Form Pesanan -> Kirim ke WhatsApp
document.getElementById('orderForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = document.getElementById('nama').value.trim();
    const layanan = document.getElementById('layananPilih').value;
    const deadline = document.getElementById('deadline').value;
    const detail = document.getElementById('detail').value.trim();

    const nomorWA = '6281237877582';
    const pesan = `Halo Admin *Apa Aja*, saya mau pesan:\n• Nama: ${nama}\n• Layanan: ${layanan}\n• Deadline: ${deadline}\n• Detail: ${detail}`;

    window.open(`https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`, '_blank');
});

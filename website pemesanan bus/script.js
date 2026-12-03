// GANTI DENGAN NOMOR WHATSAPP APR TRANS
// Contoh: 6281234567890
const nomorWhatsApp = "082318643435";

function bukaWhatsApp(pesan) {
    const url =
        "https://wa.me/" +
        082318643435 +
        "?text=" +
        encodeURIComponent(pesan);

    window.open(url, "_blank");
}

function pesanUmum() {

    const pesan =
        "Halo APR TRANS, saya ingin memesan bus pariwisata. " +
        "Mohon informasi harga, kapasitas, jadwal, dan rute yang tersedia.";

    bukaWhatsApp(pesan);
}

function pesanBus(namaBus) {

    const pesan =
        "Halo APR TRANS, saya tertarik dengan armada " +
        namaBus +
        ". Mohon informasi harga sewa, kapasitas, jadwal, dan rute.";

    bukaWhatsApp(pesan);
}

function toggleMenu() {

    const menu = document.getElementById("navMenu");

    menu.classList.toggle("active");
}
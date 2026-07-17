// Javascript Function Method - Latihan 8 Filter, Map & Reduce

// Ambil semua elemen video
const videos = Array.from(document.querySelectorAll("[data-duration]"));

// Pilih hanya JAVASCRIPT LANJUTAN
let jsLanjut = videos.filter(video => video.textContent.includes("JAVASCRIPT LANJUTAN"))

    // Ambil durasi masing - masing video
    .map(item => item.dataset.duration)

    // Ubah durasi menjadi float, ubah menit menjadi detik
    .map(waktu => {
        // 10:30 -> [10, 30] split
        const parts = waktu.split(":").map(part => parseFloat(part));
        return (parts[0] * 60) + parts[1];
    })

    // Jumlahkan semua detiknya
    .reduce((total, detik) => total + detik);

// Ubah formatnya jadi jam, menit dan detik
const jam = Math.floor(jsLanjut / 3600);
jsLanjut = jsLanjut - jam * 3600;
const menit = Math.floor(jsLanjut / 60);
const detik = jsLanjut - menit * 60;

// Simpan di DOM
const pDurasi = document.querySelector(".total-durasi");
pDurasi.textContent = `${jam} Jam, ${menit} Menit, ${detik} Detik.`;
const jmlVideo = videos.filter(video => video.textContent.includes("JAVASCRIPT LANJUTAN")).length;
const pJmlVideo = document.querySelector(".jumlah-video");
pJmlVideo.textContent = `${jmlVideo} Video.`;
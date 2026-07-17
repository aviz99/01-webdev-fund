// Javascript Function Method - Timing Method

// setTimeout() akan menjalankan program kita dan akan menunggu beberapa waktu tertentu.
// function tampilkanPesan() {
//     console.log("Halo Dunia.");
// }
// setTimeout(tampilkanPesan, 3000);
// setTimeout(function() {
//     console.log("Hello World");
// }, 3000);
// const tes = setTimeout(function() {
//     console.log("Hello World");
// }, 5000);

// const tombol = document.querySelector("#tombol");
// tombol.addEventListener("click", function() {
//     clearTimeout(tes);
//     console.log("Selesai");
// });
    
// setInterval() menjalankan program berulang - ulang pada interval tertentu.
// const tes = setInterval(function() {
//     console.log("Hello World");
// }, 2000);
    
// const tombol = document.querySelector("#tombol");
// tombol.addEventListener("click", function() {
//     clearInterval(tes);
//     console.log("Selesai Coy");
// });

// Latihan Program Hitung Mundur
const tanggalTujuan = new Date("May 16, 2026 18:26:00").getTime();
const hitungMundur = setInterval(function() {
    const sekarang = new Date().getTime();
    const selisih = tanggalTujuan - sekarang;
    const hari = Math.floor(selisih / (1000 * 60 * 60 * 24));
    const jam = Math.floor(selisih % (1000 * 60 * 60 * 24) / (1000 * 60 * 60));
    const menit = Math.floor(selisih % (1000 * 60 * 60) / (1000 * 60));
    const detik = Math.floor(selisih % (1000 * 60) / 1000);
    const teks = document.querySelector("#teks");
    teks.innerHTML = `Waktu Anda Tinggal : ${hari} Hari, ${jam} Jam, ${menit} Menit, ${detik} Detik Lagi!!!`;

    if( selisih < 0 ) {
        clearInterval(hitungMundur);
        teks.innerHTML = "Waktu Anda HABIS!!!";
    }
}, 1000);



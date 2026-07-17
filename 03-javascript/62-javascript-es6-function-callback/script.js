// Javascript ES6 - Callback
// Callback adalah sebuah function yang dikirimkan sebagai parameter pada function yang lain.
// Callback adalah sebuah function yang dieksekusi setelah fungsi lain selesai dijalankan.

// Synchronous Callback
// function halo(nama) {
//     alert(`Halo, ${nama}`);
// }

// function tampilkanPesan(callback) {
//     const nama = prompt("Masukkan nama : ");
//     callback(nama);
// }

// tampilkanPesan(halo);

// function tampilkanPesan(callback) {
//     const nama = prompt("Masukkan nama : ");
//     callback(nama);
// }

// tampilkanPesan(nama => alert(`Halo ${nama}`));

// const mhs = [
//     {
//         "nama": "Ali Havizni",
//         "nrp": "201631253",
//         "email": "ahavizni@gmail.com",
//         "jurusan": "Teknik Informatika",
//         "idDosenWali": 1
//     },
//     {
//         "nama": "Nurlailatul Jamilah",
//         "nrp": "202501001",
//         "email": "lala@gmail.com",
//         "jurusan": "Farmasi",
//         "idDosenWali": 2
//     },
//     {
//     "nama": "Indah",
//         "nrp": "202502002",
//         "email": "indah@gmail.com",
//         "jurusan": "Kebidanan",
//         "idDosenWali": 3 
//     }
// ];

// console.log("mulai");
// mhs.forEach(m => console.log(m.nama));
// console.log("selesai");

// Asynchronous Callback
// function getDataMhs(url, success, error) {
//     let xhr = new XMLHttpRequest();
//     xhr.onreadystatechange = function() {
//         if( xhr.readyState === 4 ) {
//             if( xhr.status === 200 ) {
//                 success(xhr.response);
//             } else if( xhr.status === 404 ) {
//                 error();
//             }
//         }
//     }

//     xhr.open("get", url);
//     xhr.send();
// }

// console.log("mulai");
// getDataMhs("data/mahasiswa.json", results => {
//     const mahasiswa = JSON.parse(results);
//     mahasiswa.forEach(m => console.log(m.nama));
// }, () => {

// });
// console.log("selesai");

// Asynchronous Callback JQuery
console.log("mulai");
$.ajax({
    url: "data/mahasiswa.json",
    success: (mhs) => {
        mhs.forEach(m => console.log(m.nama));
    },
    error: (e) => {
        console.log(e.responseText);
    }
});
console.log("selesai");

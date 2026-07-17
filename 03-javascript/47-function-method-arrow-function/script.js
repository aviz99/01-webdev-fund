// Javascript Function Method - Arrow Function
// const tampilNama = function(nama) {
//     return `Halo, ${nama}`;
// }

// console.log(tampilNama("Ali"));

// const tampilNama = (nama) => {
//     return `Halo, ${nama}`;
// }

// console.log(tampilNama("Uus"));

// const tampilNama = (nama, waktu) => {
//     return `Halo ${nama}, Selamat ${waktu}.`;
// }
// console.log(tampilNama("Edgar", "Pagi"));

// implisit return
// const tampilNama = nama => `Halo, ${nama}`;
// console.log(tampilNama("Bambang"));

// const tampilNama = () => "Hello World";
// console.log(tampilNama());

let mahasiswa = ["Ali Havizni", "Abdul Malik Karim", "Yusra Dinata"];
// let jumlahHuruf = mahasiswa.map(function(nama) {
//     return nama.length;
// });
// console.log(jumlahHuruf);

// let jumlahHuruf = mahasiswa.map( nama => nama.length );
// console.log(jumlahHuruf);

let jumlahHuruf = mahasiswa.map( nama => ({ nama, jmlHuruf: nama.length }));
console.table(jumlahHuruf);
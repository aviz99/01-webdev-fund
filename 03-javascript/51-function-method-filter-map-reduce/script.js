// Javascript Function Method - Filter, Map & Reduce
const angka = [-1, 8, 9, 1, 4, -5, -4, 3, 2, 9];

// mencari angka >= 3
// for
// const newAngka = [];
// for(let i = 0; i <= angka.length; i++) {
//     if( angka[i] >= 3 ) {
//         newAngka.push(angka[i]);
//     }
// }

// filter
// const newAngka = angka.filter( a => a >= 3 );
// console.log(newAngka);

// map adalah petakan semua element pada array dengan function / fungsi yang baru.
// map tidak mengubah isi array yang baru
// kalikan* semua angka dengan 2
// const newAngka = angka.map(a => a * 2);
// console.log(angka);
// console.log(newAngka);

// reduce
// jumlahkan seluruh elemen pada array
// Array.reduce((accumulator, currentValue) => return accumulator + currentValue, nilaiAwal)
// currentValue atau element array yang ingin dilooping
// accumulator adalah hasil dari proses nya
// nilaiAwal jika tidak diberikan maka default nya 0
// 0 + -1 + 8 + 9 + 1 + 4 + -5 + -4 + 3 + 2 + 9
// const newAngka = angka.reduce((accumulator, currentValue) => accumulator + currentValue, 5);
// console.log(newAngka);

// Method Chaining filter, map, & reduce bisa di chaining dalam 1 deklarasi
// cari angka > 5,
// kalikan* 3,
// jumlahkan semua nya
const hasil = angka.filter(a => a > 5)
    .map(a => a * 3)
    .reduce((acc, curr) => acc + curr, 0);
console.log(hasil);


// Javascript Array - Manipulasi Array Slice, Splice, Foreach, Map, Sort, Find & Filter
// .slice = digunakan untuk mengambil bagian dari beberapa array untuk menjadi array yang baru.
// .splice = digunakan untuk menyambung atau menambal atau menyisipkan sebuah elemen array di tengah - tengah array.
// .splice(mulaiDariIndexBerapa, optmauDihapusBerapa, optmauDitambahElemenBaruApa, ...)
// .splice bisa menambahkan lebih dari 1 elemen
// .slice(mauDiirisMulaiIndexKeberapa, mauSampaiAkhirnyaBerapa)
// .slice akan mengambil mulai dari index awal yang ditentukan ke array yang baru, tetapi index akhir tidak.
// .slice menghasilkan array yang baru.
// .foreach & .map kedua method ini digunakan untuk looping pada array dan kita bisa melakukan sesuatu pada elemen - elemen yang ada didalam array nya.
// .map digunakan untuk looping pada array dan mengembalikan sebuah array.
// .forEach digunakan untuk looping pada array tetapi tidak mengembalikan sebuah array.
// .sort digunakan untuk mengurutkan isi elemen array nya dan mengurutkan karakter pertamanya.
// .filter & .find kedua method ini untuk mencari elemen pada array.
// .find untuk mencari elemen pada array dan mengembalikan 1 nilai.
// .filter untuk mencari elemen pada array dan mengembalikan banyak nilai dalam bentuk array.

// 1. .splice
// var arr = ["Ali", "Naufal", "Tresna"];
// arr.splice(2, 0, "Malik", "Lala");
// arr.splice(1, 2, "Thahira", "Tajul");
// console.log(arr.join(", "));

// 2. .slice
// var arr = ["Ali", "Naufal", "Tresna", "Malik", "Tajul"];
// var newArr = arr.slice(1, 3);
// console.log(arr.join(", "));
// console.log(newArr.join(", "));

// 3. .foreach
// var angka = [1,2,3,4,5,6,7,8];
// var nama = ["Ali", "Naufal", "Tresna"];
// var cetakAngka = function(e) {
//     console.log(e);
// }
// angka.forEach(cetakAngka);

// angka.forEach(function(e) {
//     console.log(e);
// });
// nama.forEach(function(e, i) {
//     console.log("Mahasiswa ke-" + (i + 1) + " adalah : " + e);
// });

// 4. .map
// var angka = [1,2,5,3,6,8,4];
// var angka2 = angka.map(function(e) {
//     return e * 2;
// });
// console.log(angka2.join(", "));

// 5. .sort
// var angka = [1,2,10,5,20,3,6,8,4];
// console.log(angka.join(", "));
// angka.sort();
// angka.sort(function(a,b) {
//     return a-b;
// });
// console.log(angka.join(", "));
    
// 6. .filter
// var angka = [1,2,10,5,20,3,6,8,4];
// var angka2 = angka.filter(function(x) {
//     return x == 5;
// });
// var angka3 = angka.filter(function(x) {
//     return x > 5;
// });
 // console.log(angka3.join(", "));
 
 // 7. .find
 var angka = [1,2,10,5,20,3,6,8,4];
 var angka2 = angka.find(function(x) {
    return x > 5;
});
console.log(angka2);

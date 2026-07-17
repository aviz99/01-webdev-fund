// Javascript - Array
// Array adalah sebuah tipe data yang bisa menampung lebih dari 1 nilai atau object.
// nilai - nilai atau object - object didalam nya memiliki urutan yang disebut index.
// kumpulan pasangan key dan nilai / key and value pair.
// index diawali dari nol.
// Key adalah index pada array dengan tipe integer yang dimulai dari 0.
// Array pada javascript tipe data nya Object.
// .length method length untuk menghitung jumlah elemen pada array didalamnya.
// key = index.
// value = elemen / nilai didalam array.
// jumlah elemen itu tidak sama dengan index.

var hari = ["Senin", "Selasa", "Rabu"];
console.log(hari.length);
// console.log(hari.at(2));
// console.log(Array.isArray(hari));
var binatang = ["Kucing", "Kelinci", "Monyet", "Panda", "Koala", "Sapi"];
// console.log(binatang[2]);
console.log(binatang.length);
var sapa = function() {
    console.log("Hello World!");
}
var myArr = [100, "Nindio", true, sapa, [3, "Nandio", false]];
// console.log(myArr);
console.log(myArr[4][1]);
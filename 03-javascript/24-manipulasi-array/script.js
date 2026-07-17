// Javascript Array - Manipulasi 
// Jika kita mengisi array yang tidak diurut maka array akan mengisi nilai undefined.
// .length = untuk mengetahui isi elemen pada array.
// .join = untuk menggabungkan seluruh isi array dan mengubah nya menjadi sebuah string.
// Method adalah sebuah function yang ada didalam object.
// .push, .pop, .unshift, shift = keempat method ini digunakan untuk menambah atau menghapus elemen array.
// .push = untuk menambahkan elemen array nya di akhir array nya 
// .pop = untuk menghapus elemen array nya di akhir array nya
// .push bisa menambahkan lebih dari 1 elemen
// .pop hanya menghapus satu persatu elemen saja
// .unshift = untuk menambahkan elemen array nya di awal array nya 
// .shift = untuk menghapus elemen array nya di awal array nya

// 1. Menambah isi array
// var arr = [100, "Bebek", true];
// console.log(arr);
// console.log(arr[1]);
// var myArr = [];
// myArr[0] = "Ali";
// myArr[1] = 800;
// myArr[2] = false;
// console.log(myArr);

// 2. Menghapus isi array
// var arr = ["Ali", "Naufal", "Tresna"];
// arr[1] = undefined;
// console.log(arr);

// 3. Menampilkan isi array
// var arr = ["Ali", "Naufal", "Tresna", "Malik", "Lala"];
// for( var i = 0; i < arr.length; i++ ) {
//     console.log("Mahasiswa ke-" + (i + 1) + " : " + arr[i]);
// }

// Method pada array
// 1. .join
// var arr = ["Ali", "Naufal", "Tresna"];
// console.log(arr.join(", "));

// 2. .push & .pop
// var arr = ["Ali", "Naufal", "Tresna"];
// arr.push("Malik");
// arr.pop();
// console.log(arr.join(", "));

// 3. .unshift & .shift
var arr = ["Ali", "Naufal", "Tresna"];
// arr.unshift("Malik");
arr.shift();
console.log(arr.join(", "));

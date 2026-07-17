// Javascript Method - Execution Context, Hoisting & Scope
// console.log(nama);
// var nama = "Ali";
// creation phase pada Global Context
// var nama = undefined;
// function nama = fn()
// hoisting
// window = global object
// this = window

// execution phase

// console.log(sayHello());
// var nama = "Ali";
// var umur = 29;

// function sayHello() {
//     return `Halo, nama saya ${this.nama} dan umur saya adalah ${this.umur} tahun.`;
// }

// function membuat Local Execution Context
// yang didalamnya terdapat creation dan execution phase
// didalamnya ada window, arguments, hoisting

// var nama = "Ali Havizni";
// var username = "@alihaviznii";

// function cetakURL(username) {
//     var instagramURL = "https://instagram.com/";
//     return instagramURL + username;
// }

// console.log(cetakURL(username));

// function a() {
//     console.log("ini a");

//     function b() {
//         console.log("ini b");

//         function c() {
//             console.log("ini c");
//         }

//         c();
//     }

//     b();
// }

// a();

function satu() {
    var nama = "Sandhika";
    console.log(nama);
}

function dua() {
    console.log(nama);
}

console.log(nama);
var nama = "Erik";
satu();
dua("Doddy");
console.log(nama);
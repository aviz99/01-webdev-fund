// Javascript Function - Variable Scope
// Javascript menganut konsep Function Scope

// keyword var akan merepresentasikan menjadi global scope yang bisa diakses dimanapun
// variable b hanya bisa digunakan didalam scope function tes()
// Didalam function itu kita mengakses variable global
// name conflict yaitu kita memiliki 2 buah variable dengan penamaan yang serupa
// global scope / window scope
// Jika kita tidak memberikan keyword var pada variable yang ada di dalam function maka variable yang ada di dalam function akan cek di variable global atau jika ada variable menggunakan keyword var maka akan menimpa variable tersebut dan digantikan menjadi variable yang ada di dalam function.
// Jika kita membuat variable global tetapi kita membuat nilai parameter di function kita maka nilai yang ada di parameter akan dianggap menjadi variable local meskipun kita sudah membuat variable global.
// var a = 1;

// function tes() {
//     var b = 2;
//     console.log(b);
// }

// tes();

// var a = 1;
// function tes() {
    // name conflict
//     var a = 2;
// }

// tes();
// console.log(a);

// var a = 1;
// function tes() {
//     var a = 2;
//     console.log(window.a);
// }

// tes();

// var a = 1;
// function tes() {
//     a = 2;
// }

// tes();
// console.log(a);

// "use strict";
// function tes() {
//     a = 2;
// }

// tes();
// console.log(a);

// function tes() {
//     var a = 2;
//     console.log(a);
// }

// tes();

var a = 1;
// function tes(a) {
//     console.log(a)
// }

// tes(2);
// console.log(a);

function tes(a) {
    console.log(a)
}

tes(a);
console.log(a);

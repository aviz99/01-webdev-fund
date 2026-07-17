// Javascript Function Method - Var, Let & Const
// Hoisting = Mengerek, menaikan, mengangkat
// let dan const sudah menganut block scope
// gunakan keyword let dan const untuk kedepannya
// const adalah nilai yang tidak akan pernah diubah
// gunakan let hanya ketika kita menggunakan for loop saja
// const digunakan untuk meminimalisir perubahan state
// let i = 10;
// console.log(i);

// function tes() {
//     for( var i = 0; i < 10; i++ ) {
//         console.log(i);
//     }
// }
// tes();

// IIFE atau SIFE Immediately Invoking Function Expression atau Self Invoking Function Expression
// (function() {
//     for( var i = 0; i < 10; i++ ) {
//         console.log(i);
//     }
// }());

// for( let i = 0; i < 10; i++ ) {
//     console.log(i);
// }
// console.log(i);

// const i = 10;
// i = 20;

// const mhs = {
//     nama : "Ali",
//     umur : 29
// }

// mhs.umur = 20;

const i = [1,2,3];
i.push(4);
console.log(i);
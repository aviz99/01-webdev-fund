// Javascript - Template Literals
// Template literals adalah string literal yang memungkinkan adanya expression didalamnya.
// menggunakan `` back tick
// multi-line string
// embedded expression
// HTML Fragments
// Expression Interpolation
// Tagged Template

// Multi-Line String
console.log(`String 1
String 2`);

// Multi-Line String (HTML Fragments)
const mhs = {
    nama: "Ali Havizni",
    umur: 29,
    nrp: "201631253",
    email: "ahavizni@gmail.com"
};

let el = `<div class="mhs">
    <h2>${mhs.nama}</h2>
    <span class="nrp">${mhs.nrp}</span>
</div>`;

console.log(el);

// Embedded Expression
const nama = "Ali Havizni";
let umur = 29;
console.log(`Halo, perkenalkan nama saya ${nama}, saya ${umur} tahun.`);

// Expression Interpolation
let a = 10;
let b = 15;
console.log(`Jika a = 10, b = 15, maka hasil penjumlahannya adalah : ${a + b}`);

// Ternary Operator
const x = 10;
console.log(`${(x % 2 == 0) ? "GENAP" : "GANJIL"}`);
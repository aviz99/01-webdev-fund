// Javascript Control Flow - For Of & For In Loop
// for of ini sebuah looping yang bisa menelusuri atau mengulang object - object yang iterable
// Iterable Object :
// String
// Array
// Arguments / NodeList
// TypedArray
// Map
// Set
// User-Defined Iterables

// For Of
// const mhs = ["Ali", "Malik", "Thahirah"];

// for(let i = 0; i < mhs.length; i++) {
//     console.log(mhs[i]);
// }

// mhs.forEach(e => console.log(e));

// for( const m of mhs ) {
//     console.log(m);
// }

// String
// const nama = "Ali";
// for( const name of nama ) {
//     console.log(name);
// }

// const mhs = ["Ali", "Malik", "Thahirah"];
// mhs.forEach((m, i) => {
//     console.log(`${m} adalah mahasiswa ke-${i + 1}.`);
// });

// for(const [i, m] of mhs.entries()) {
//     console.log(`${m} adalah mahasiswa ke-${i + 1}.`);
// }

// NodeList
// const liNama = document.querySelectorAll(".nama");
// for( const n of liNama ) {
//     console.log(n.innerHTML);
// }

// Arguments
// function jumlahkanAngka() {
//     let jumlah = 0;
//     for( const a of arguments ) {
//         jumlah += a;
//     }
//     return jumlah;
// }

// console.log(jumlahkanAngka(1,2,3,4,5));

// For In adalah looping yang bisa menelusuri atau mengulang object - object yang enumerable
// Enumerable = Properti - properti pada object

// For In

const mhs = {
    nama: "Ali",
    umur: 29,
    email: "ahavizni@gmail.com"
}

// for( const m in mhs ) {
//     console.log(m);
// }

for( const m in mhs ) {
    console.log(mhs[m]);
}
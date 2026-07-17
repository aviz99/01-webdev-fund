// Javascript Function Method - Destructuring Assignment.
// Destructuring Assingment / Function adalah sebuah expression pada js yang membuat kita dapat membongkar atau di unpack nilai dari array atau properti dari object ke dalam variable yang terpish.

// Destructuring Array
// const perkenalan = ["Halo", "nama", "saya", "Ali Havizni"];
// const [salam, satu, dua, nama] = perkenalan;

// skipping items
// const [salam, , , nama] = perkenalan;

// console.log(salam);
// console.log(nama);

// swap items menukar isi array
// let a = 1;
// let b = 2;
// console.log(a);
// console.log(b);
// [a, b] = [b, a];
// console.log(a);
// console.log(b);

// return value pada function
// function coba() {
//     return [1, 2];
// }

// const [a, b] = coba();
// console.log(b);

// Rest Parameter
// const [a, ...values] = [1, 2, 3, 4, 5];
// console.log(a);
// console.log(values);

// Destructuring Object
// const mhs = {
//     nama: "Ali Havizni",
//     umur: 29
// }

// const {nama, umur} = mhs;
// console.log(nama);

// Assignment tanpa deklarasi object
// ({nama, umur} = {
//     nama: "Ali Havizni",
//     umur: 29
// })

// console.log(umur);

// Assign ke variable baru
// const mhs = {
//     nama: "Ali Havizni",
//     umur: 29
// }

// const {nama: n, umur: u} = mhs;
// console.log(u);

// Memberikan default value
// const mhs = {
//     nama: "Ali Havizni",
//     umur: 29,
//     email: "ahavizni@gmail.com"
// }

// const {nama, umur, email = "ahaydefault@gmail.com"} = mhs;
// console.log(email);

// Memberikan default value dan assign ke variable baru
// const mhs = {
//     nama: "Ali Havizni",
//     umur: 29,
//     email: "ahavizni@gmail.com"
// }

// const {nama: n, umur: u, email: e = "ahaydefault@gmail.com"} = mhs;
// console.log(e);

// Rest Parameter pada assign variable baru
// const mhs = {
//     nama: "Ali Havizni",
//     umur: 29,
//     email: "ahavizni@gmail.com"
// }

// const { nama, ...values } = mhs;
// console.log(values);

// Mengambil field pada object yang object itu kita kirim itu sebagai parameter / argument function
const mhs = {
    id: 123,
    nama: "Ali Havizni",
    umur: 29,
    email: "ahavizni@gmail.com"
}

function getProp({ nama }) {
    return nama;
}

console.log(getProp(mhs));
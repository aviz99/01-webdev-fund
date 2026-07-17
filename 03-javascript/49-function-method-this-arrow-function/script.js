// Javascript Function Method - This Pada Arrow Function
// Arrow Function tidak memiliki konsep this

// Constructor Function

// const Mahasiswa = function(nama, umur) {
//     this.nama = "Ali";
//     this.umur = 29;
//     this.sayHello = function() {
//         console.log(`Halo, nama saya ${this.nama}, umur saya ${this.umur} tahun.`)
//     }
// }

// const mhsAli = new Mahasiswa();

// Arrow Function
// const Mahasiswa = function(nama, umur) {
//     this.nama = "Ali";
//     this.umur = 29;
//     this.sayHello = () => {
//         console.log(`Halo, nama saya ${this.nama}, umur saya ${this.umur} tahun.`)
//     }
// }

// const mhsAli = new Mahasiswa();

// Object Literal
// Arrow Function tidak bisa digunakan di Object Literal
// const mhs1 = {
//     nama : "Ali",
//     umur : 29,
//     sayHello : () => {
//         console.log(`Halo, nama saya ${this.nama}, umur saya ${this.umur} tahun.`); 
//     }
// }

// Arrow Function bisa digunakan di Function Declaration
// const Mahasiswa = function(nama, umur) {
//     this.nama = "Ali";
//     this.umur = 29;
//     this.sayHello = function() {
//         console.log(`Halo, nama saya ${this.nama}, umur saya ${this.umur} tahun.`)
//     }

//     setInterval(() => {
//         console.log(this.umur++);
//     }, 500);
// }

// const mhsAli = new Mahasiswa();

// Case In Real
const box = document.querySelector(".box");
box.addEventListener("click", function() {
    let satu = "size";
    let dua = "caption";
    if(this.classList.contains(satu)) {
        [satu, dua] = [dua, satu];
    }

    this.classList.toggle(satu);
    setTimeout(() => {
        this.classList.toggle(dua);
    }, 600);
});
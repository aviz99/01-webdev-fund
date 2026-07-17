// Javascript Object - Prototype

// let methodMahasiswa = {
//     makan: function(porsi) {
//         this.energi += porsi;
//         console.log(`Halo, ${this.nama} selamat makan!`);
//     },

//     kerja: function(jam) {
//         this.energi -= jam;
//         console.log(`Halo, ${this.nama} selamat bekerja!`);
//     },

//     tidur: function(jam) {
//         this.energi += jam * 2;
//         console.log(`Halo, ${this.nama} selamat tidur!`);
//     }
// }

// function Mahasiswa(nama, energi) {
//     let mahasiswa = Object.create(methodMahasiswa);
//     mahasiswa.nama = nama;
//     mahasiswa.energi = energi;
//     return mahasiswa;
// }

// let mhsAli = Mahasiswa("Ali", 10);
// let mhsLala = Mahasiswa("Lala", 10);

// Prototype
function Mahasiswa(nama, energi) {
    this.nama = nama;
    this.energi = energi;
}

Mahasiswa.prototype.makan = function(porsi) {
    this.energi += porsi;
    return `Halo, ${this.nama} selamat makan!`;
}

Mahasiswa.prototype.kerja = function(jam) {
    this.energi -= jam;
    return `Halo, ${this.nama} selamat bekerja!`;
}

Mahasiswa.prototype.tidur = function(jam) {
    this.energi += jam * 2;
    return `Halo, ${this.nama} selamat tidur!`;
}

let mhsAli = new Mahasiswa("Ali", 10);

// Class Javascript
// class Mahasiswa {
//     constructor(nama, energi) {
//         this.nama = nama;
//         this.energi = energi;
//     }

//     makan(porsi) {
//         this.energi += porsi;
//         return `Halo, ${this.nama} selamat makan!`;
//     }

//     kerja(jam) {
//         this.energi -= jam;
//         return `Halo, ${this.nama} selamat bekerja!`;
//     }

//     tidur(jam) {
//         this.energi += jam * 2;
//         return `Halo, ${this.nama} selamat tidur!`;
//     }
// }

// let mhsAli = new Mahasiswa("Ali", 10);

// let angka = [2, 3, 1];
// console.log(angka);
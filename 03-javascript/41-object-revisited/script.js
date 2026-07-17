// Javascript Object Revisited

// 1. Object Literal
let mahasiswa1 = {
    nama: "Ali Havizni",
    energi: 10,
    makan: function(porsi) {
        this.energi = this.energi + porsi;
        console.log(`Halo ${this.nama}, selamat makan!`);
    }
}

// 2. Function Declaration
function Mahasiswa2(nama, energi) {
    let mahasiswa = {};
    mahasiswa.nama = nama;
    mahasiswa.energi = energi;

    mahasiswa.makan = function(porsi) {
        this.energi += porsi;
        console.log(`Halo, ${this.nama} selamat makan!`);
    };
    
    return mahasiswa;
    
}

let mhsAli = Mahasiswa2("Ali", 10);
let mhsTresna = Mahasiswa2("Tresna", 20);

// 3. Constructor Function
function Character1(nama, energi) {
    this.nama = nama;
    this.energi = energi;
    this.makan = function(porsi) {
        this.energi += porsi;
        console.log(`Halo, ${this.nama} selamat makan!`);
    };
}

let charMalik = new Character1("Malik", 30);
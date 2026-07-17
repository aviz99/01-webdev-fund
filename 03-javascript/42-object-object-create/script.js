// Javascript Object - Object.create

// Object.create adalah sebuah method yang membuat object tetapi object yang dibuat berdasarkan pewarisan dari parent object.

// 4. Object.create()
let methodCharacter = {

    makan: function(porsi) {
        this.energi += porsi;
        console.log(`Halo, ${this.nama} selamat makan!`);
    },

    bekerja: function(jam) {
        this.energi -= jam;
        console.log(`Halo, ${this.nama} selamat bekerja!`);
    },

    tidur: function(waktu) {
        this.energi += waktu * 2;
        console.log(`Halo, ${this.nama} selamat tidur!`);
    }
};

function Karakter(nama, energi) {
    let mahasiswa = Object.create(methodCharacter);
    mahasiswa.nama = nama;
    mahasiswa.energi = energi;
    return mahasiswa;
}

let charAli = Karakter("Ali", 10);
let charLala = Karakter("Lala", 10);
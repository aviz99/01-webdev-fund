// Javascript - Object
// Object adalah sekumpulan nilai yang memiliki nama
// Variable didalam object = Property
// Function didalam object = Method

// var mhs = {
//     nama : "Ali Havizni",
//     umur : 29,
//     ips : [3.00, 2.50, 3.20],
//     alamat : {
//         jalan : "Jl. Ke Hati Kamu No.321",
//         kota : "Tangerang Selatan",
//         provinsi : "Banten"
//     } 
// };

// Object Literal
var mhs = {
    nama : "Ali Havizni",
    nrp : "201631253",
    email : "ahavizni@gmail.com",
    jurusan : "Teknik Informatika"
};

// Function Declaration
function buatObjectMhs(nama, nrp, email, jurusan) {
    var mhs1 = {};
    mhs1.nama = nama;
    mhs1.nrp = nrp;
    mhs1.email = email;
    mhs1.jurusan = jurusan;
    return mhs1;
}

var mhs2 = buatObjectMhs("Lala", "202501002", "nurlailatuljamilah@gmail.com", "Farmasi");

// Constructor Function (keyword new)
function Mahasiswa(nama, nrp, email, jurusan) {
    // var this = {};
    this.nama = nama;
    this.nrp = nrp;
    this.email = email;
    this.jurusan = jurusan;
    // return this;
}

var mhs3 = new Mahasiswa("Naufal", "201505005", "naufalnatoariqokhandi@gmail.com", "Ilmu Komunikasi");
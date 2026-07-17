// Javascript - Functions

// User-Defined Functions
// Built-In Functions
// Function harus mengembalikan nilai dengan menggunakan keyword return
// return juga cara untuk memberhentikan function

// Function Declaration
// function jumlahDuaBilangan(a, b) {
//     return a + b;
// }
// alert(jumlahDuaBilangan(3, 6));

// Function Expression
// var jumlahDuaBilangan = function(a, b) {
//     return a + b;
// }
// console.log(jumlahDuaBilangan(22, 67));

function jumlahVolumeKubus(a, b) {
    var volumeA;
    var volumeB;
    var jumlahDuaKubus;
    volumeA = a * a * a;
    volumeB = b * b * b;
    jumlahDuaKubus = volumeA + volumeB;
    return jumlahDuaKubus;
}

console.log(jumlahVolumeKubus(8, 3));
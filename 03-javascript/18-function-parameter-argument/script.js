// Javascript Function - Parameter & Argument
// Parameter adalah variable yang ditulis didalam kurung pada saat function dibuat, digunakan untuk menampung nilai yang dikirimkan saat function dipanggil.
// Argument adalah nilai yang dikirimkan pada parameter saat function dipanggil.
// Jika parameter lebih sedikit dari argument, maka argument kelebihannya akan diabaikan.
// Jika parameter nya lebih banyak dari argument, maka parameter kelebihannya akan diisi dengan nilai undefined.
// arguments adalah array yang berisi nilai yang dikirimkan saat fungsi dipanggil.
// array dan arguments menganut nilai index yaitu setiap nilai nya di awali dengan index 0
// Karena tipe nya array, kita bisa looping setiap nilai nya

// function tambah(a, b) {
//     return a + b;
// }

// var hasil = tambah(2, 3);
// console.log(tambah(2, 3));

function tambah() {
    var hasil = 0;
    for( var i = 0; i < arguments.length; i++ ) {
        hasil += arguments[i];
    }
    return hasil;
}
console.log(tambah(2, 3, 5, 6));

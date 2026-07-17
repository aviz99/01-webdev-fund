// Javascript Function - Recursion
// Recursion atau rekursif adalah fungsi yang bisa memanggil diri nya sendiri.
// Rekursif harus berakhir dan menghasilkan nilai.
// Kondisi berhenti sebuah rekursif yang menghasilkan sebuah nilai = Base Case
// Rekursif semua looping bisa dibuat rekursif, tapi tidak sebaliknya.
// Rekursif bisa digunakan untuk :
// Menggantikan looping,
// Bilangan Fibonacci,
// Pencarian dan penelusuran pada struktur data list dan tree,
// Bahasa pemrograman yang tidak memiliki pengulangan : Haskell, Erlang, Prolog dll.

// function tampilAngka(n) {
    // Base Case
//     if( n === 0 ) return;
//     console.log(n);
//     return tampilAngka(n-1);
// }

// tampilAngka(10);

function faktorial(n) {
    if( n === 0 ) return 1;
    return n * faktorial(n-1);
}

var hitungFaktorial = faktorial(5);
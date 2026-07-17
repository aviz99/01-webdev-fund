// Javascript Control Flow - Percabangan Kondisional Else If Statement
var angka = prompt("Masukkan angka:");

// if( angka % 2 == 0 ) {
//     alert(angka + " adalah bilangan GENAP.");
// } else {
//     alert(angka + " adalah bilangan GANJIL.")
// }

if( angka % 2 == 0 ) {
    alert( angka + " adalah bilangan GENAP." );
} else if( angka % 2 == 1 ) {
    alert( angka + " adalah bilangan GANJIL." );
} else {
    alert("Yang anda masukkan bukan angka.")
}
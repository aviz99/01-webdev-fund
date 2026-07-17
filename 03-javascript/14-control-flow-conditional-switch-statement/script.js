// Javascript Control Flow - Percabangan Kondisional Switch Statement
// switch(ekspresiataukondisi) {
//  case "nilai 1":
//      aksi 1
//  break;
//  case "nilai 2":
//      aksi 2
//  break;
//  case "nilai n":
//      aksi n
//  break;
//  default:
//      aksi default
//  break;
// }
// prompt() menghasilkan sebuah nilai bertipe data string
// var angka = parseInt(prompt("Masukkan angka:"));

// if( angka % 2 === 0 ) {
//     alert( angka + " adalah bilangan GENAP." );
// } else if( angka % 2 === 1 ) {
//     alert( angka + " adalah bilangan GANJIL.");
// } else {
//     alert("Yang anda masukkan bukan BILANGAN.");
// }
// switch( angka ) {
//     case 1:
//         alert("Anda memasukkan angka 1");
//         break;
//     case 2:
//         alert("Anda memasukkan angka 2");
//         break;
//     case 3:
//         alert("Anda memasukkan angka 3");
//         break;
//     default :
//         alert("Angka yang anda masukkan salah");
//         break;
// }

var item = prompt("Masukkan nama makanan / minuman : \n(cth: sapi, ayam, susu kurma, babi, khamer, anjing)");

switch( item ) {
    case "sapi":
    case "ayam":
    case "susu kurma":
        alert("Makanan / Minuman yang anda pesan HALAL");
        break;
    case "babi":
    case "khamer":
    case "anjing":
        alert("Makanan / Minuman yang anda pesan HARAM");
        break;
    default:
        alert("Makanan / Minuman yang anda pesan tidak ada");
        break;
}

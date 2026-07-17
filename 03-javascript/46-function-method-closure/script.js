// Javascript Function Method - Closure
// Tujuan untuk membuat closure pada function untuk membuat Function Factories
// Untuk membuat private method 
// Lexical Scope
// function init() {
//     let nama = "Ali";
//      Closure / Inner Function
//     function tampilNama() {
//         console.log(nama);
//     }
//     tampilNama();
// }
// init();

// function init() {
//     let nama = "Ali";
//     function tampilNama() {
//         console.log(nama);
//     }
//     return tampilNama;
// }

// let panggilNama = init();
// panggilNama();

// function init() {
//     function tampilNama(nama) {
//         console.log(nama);
//     }
//     return tampilNama;
// }

// let panggilNama = init();
// panggilNama("Havizni");

// function init() {
//     return function (nama) {
//         console.log(nama);
//     }
// }

// let panggilNama = init();
// panggilNama("Rangga");
// panggilNama("Uus");

// function ucapkanSalam(waktu) {
//     return function(nama) {
//         console.log(`Halo ${nama}, Selamat ${waktu}, Semoga Harimu Menyenangkan.`);
//     }
// }

// Factories Function kita membuat function sesuai dengan function yang lain.
// let selamatPagi = ucapkanSalam("Pagi");
// let selamatSiang = ucapkanSalam("Siang");
// let selamatMalam = ucapkanSalam("Malam");

// selamatPagi("Nando");
// selamatMalam("Fachrul");
// console.dir(selamatMalam);

let add = (function() {
    let counter = 0;
    return function() {
        return ++counter;
    }
})();

counter = 100;


console.log(add());
console.log(add());
console.log(add());
console.log(add());
console.log(add());
console.log(add());
console.log(add());


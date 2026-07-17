// Javascript - Strict Mode
// Saat kita menjalankan kode program javascript, secara default kode program kita berjalan dalam mode tidak strict, atau istilahnya sloppy mode.
// Pada ES5, diperkenalkan mode strict, dimana ketika strict mode dijalankan, maka akan merubah beberapa cara kerja di JS, seperti:
// 1. Merubah beberapa JS error dari yang tadinya silent error, menjadi throw error (terlihat).
// 2. Memperbaiki beberapa kesalahan engine JS untuk optimisasi.
// 3. Menolak beberapa kode perintah yang kedepannya akan digunakan di ES.

function useStrictMode() {
    "use strict"
    const person = {
        firstName: "Ali",
    }

    with (person) {
        console.log(firstName);
    }
};

useStrictMode();
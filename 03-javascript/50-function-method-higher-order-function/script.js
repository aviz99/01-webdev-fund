// Javascript Function Method - Higher Order Function
// Higher Order Function adalah function yang beroperasi pada function yang lain.
// First Class Function yang dimana Javascript memperlakukan function sebagai object.
// Function yang kita simpan kedalam argument = callback.
// Function yang memiliki callback di argument nya = Higher Order Function.
// Contoh Higher Order Function yang sering digunakan :
// Array.prototype.map();
// Array.prototype.filter();
// Array.prototype.reduce();

// function kerjakanTugas(matakuliah, selesai) {
//     console.log(`Mulai mengerjakan tugas ${matakuliah}`);
//     selesai();
// }

// function selesai() {
//     alert("Selesai mengerjakan tugas!!!")
// }

// kerjakanTugas("Pemrograman Web", selesai);

// let total = 0,
//     count = 1;
// while(count <= 10) {
//     total += count;
//     count += 1;
// }
// console.log(total);

// function repeatLog(n) {
//     for(let i = 0; i < n; i++) {
//         console.log(i);
//     }
// }

// repeatLog(10);

function repeat(n, action) {
    for(let i = 0; i < n; i++) {
        action(i);
    }
}
repeat(10, console.log);
repeat(3, alert);
// Javascript ES6 - Asynchronous
// Javascript adalah bahasa pemrograman tingkat tinggi dan dinamis yang secara umum dapat berjalan pada browser.
// Single-Threaded
// Thread adalah urutan eksekusi kode yang dapat dilakukan secara bebas / independent satu sama lain.
// Asynchronous + Single-Threaded = Concurrency.
// Asynchronous + Multi-Threaded = Parallelism.
// Single & Multi-Thread adalah lingkungan eksekusi (task).
// Blocking & Non-blocking adalah teknik ngoding (IO related).
// Synchronous & Asynchronous adalah teknik ngoding (HTTP Request related).
// Concurrent & Parallel adalah lingkungan eksekusi task ada hubungan nya dengan infrastruktur, hardware, virtualisasi dll.
// Javascript Machine = V8 Engine.
// V8 Engine terdiri dari heap & stack.
// Heap digunakan untuk alokasi memory , penyimpanan variable, function, hoisting dll.
// Stack digunakan untuk pemanggilan function dan eksekusi script nya (Function Call & Execution Context).

console.log("satu");
setTimeout(function tunggu() {
    console.log("dua");
}, 5000);
console.log("three");

// $.on('button', 'click', function onClick() {
//     setTimeout(function timer() {
//         console.log('You clicked the button!');    
//     }, 2000);
// });

// console.log("Hi!");

// setTimeout(function timeout() {
//     console.log("Click the button!");
// }, 5000);

// console.log("Welcome to loupe.");
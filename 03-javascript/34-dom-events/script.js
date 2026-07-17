// Javascript DOM - Events
// Cara mendengarkan atau nangkap atau menjalankan sebuah events :

// const p3 = document.querySelector(".p3");
// Event Handler = Inline HTML Attribute & Element Method

// Inline HTML Attribute
// function ubahWarnaP2() {
//     p2.style.backgroundColor = "lightskyblue";
// }

// function ubahWarnaP3() {
//     p3.style.backgroundColor = "lightskyblue";
// }

// Element Method
// const p2 = document.querySelector(".p2");
// p2.onclick = ubahWarnaP2;

// addEventListener()
// const p4 = document.querySelector("section#b p");
// p4.addEventListener("click", function() {
    // ambil
    // const ul = document.querySelector("section#b ul");
    // buat tag / element
    // const liBaru = document.createElement("li");
    // buat text atau isi
    // const teksLiBaru = document.createTextNode("Ini li baru.");
    // pasang tag sama text atau isi nya
    // liBaru.appendChild(teksLiBaru);
    // ditaro
//     ul.appendChild(liBaru);
// });

const p3 = document.querySelector(".p3");
// melakukan merubah background color dan warna tulisan secara bersamaan
// Event Handler tidak berhasil karena akan menimpa event sebelumnya
// p3.onclick = function() {
//     p3.style.backgroundColor = "lightskyblue";
// }

// p3.onclick = function() {
//     p3.style.color = "red";
// }

// addEventListener()
// p3.addEventListener("click", function() {
//     p3.style.backgroundColor = "lightskyblue";
// });

// p3.addEventListener("dblclick", function() {
//     p3.style.color = "red";
// });

p3.addEventListener("mouseenter", function() {
    p3.style.backgroundColor = "lightskyblue";
});

p3.addEventListener("mouseleave", function() {
    p3.style.backgroundColor = "white";
});

// Daftar Events :
// Mouse Event : click, dbclick, mouseover, mouseenter, mouseup, wheel dll
// Keyboard Event : keydown, keypress, keyup dll
// Resources Event
// Focus Event
// View Event : resize, scroll dll
// Form Event : reset, submit dll
// CSS Animation & Transition Event
// Drag & Drop Event
// dll
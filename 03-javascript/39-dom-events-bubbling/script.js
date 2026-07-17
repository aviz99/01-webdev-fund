// Javascript DOM - Event Bubbling DOM

// preventDefault adalah sebuah method yang ada pada object event ini, tujuan adalah untuk menghentikan aksi default yang dilakukan oleh sebuah element.

// Event Bubbling itu adalah ketika kita mempunyai sebuah event di child nya dan di parent nya ketika kita jalankan event di child nya maka event pada parentnya akan dijalankan juga.

// stopPropagation adalah method yang ada pada object event ini, tujuan nya adalah untuk menghentikan event dari parent nya.

// const close = document.querySelector(".close");
// const card = document.querySelector(".card");

// close.addEventListener("click", function() {
//     card.style.display = "none";
// });

// DOM Traversal
// const close = document.querySelectorAll(".close");

// for( let i = 0; i < close.length; i++ ) {
//     close[i].addEventListener("click", function(e) {
//         // close[i].parentElement.style.display = "none";
//         e.target.parentElement.style.display = "none";
//     });
// }

// close.forEach(function(el) {
//     el.addEventListener("click", function(e) {
//         e.target.parentElement.style.display = "none";
//         e.preventDefault();
//         e.stopPropagation();
//     });
// });

// DOM Traversal Method
// parentNode menghasilkan node
// parentElement menghasilan element
// nextSibling menghasilkan node
// nextElementSibling menghasilkan element
// previousSibling menghasilkan node
// previousElementSibling menghasilkan element

// const nama = document.querySelector(".nama");
// console.log(nama.nextElementSibling);

// const cards = document.querySelectorAll(".card");
// cards.forEach(function(card) {
//     card.addEventListener("click", function(e) {
//         alert("ok");
//     });
// });

const container = document.querySelector(".container");
container.addEventListener("click", function(e) {
    if( e.target.className == "close" ) {
        e.target.parentElement.style.display = "none";
        e.preventDefault();
    }
});